const assert = require('node:assert/strict');
const { PassThrough } = require('node:stream');

module.exports = async function checkMixedLoaders(
  { Connection, ErrorType, Packet, Session },
  loadScreen,
) {
  const stream = new PassThrough();
  try {
    const connection = new Connection(stream, { open: false });
    const session = new Session(connection);
    const { ScreenConfigurator } = await loadScreen();

    const response = new Packet(Packet.baseSize + 1);
    response.ack = ErrorType.Succeeded;
    response.data[0] = 1;
    const destinations = [];
    const respond = async ({ destination }) => {
      destinations.push(destination);
      return response;
    };
    connection.send = respond;
    connection.trySend = respond;

    const fromConnection = new ScreenConfigurator(connection);
    assert.equal(fromConnection.session.connection, connection);
    assert.equal(await fromConnection.session.ReadIsHasDVI(2), 1);

    const fromSession = new ScreenConfigurator(session);
    assert.equal(fromSession.session, session);
    assert.equal(await fromSession.ReadHasDVISignalIn(3), true);
    assert.deepEqual(destinations, [2, 3]);
    assert.equal(typeof session.ReadMGCoefData, 'undefined');
  } finally {
    stream.destroy();
  }
};
