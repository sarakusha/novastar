const assert = require('node:assert/strict');
const path = require('node:path');
const test = require('node:test');
const ts = require('typescript');
const { Session } = require('@novastar/codec');
const addressMapping = require('@novastar/native/AddressMapping');
const getLowGrayPull = require('@novastar/native/api/GetLowGrayPull');
const readBlueBrightness = require('@novastar/native/api/ReadBlueBrightness');
const readGreenBrightness = require('@novastar/native/api/ReadGreenBrightness');
const readRedBrightness = require('@novastar/native/api/ReadRedBrightness');
const readResolutionExtend = require('@novastar/native/api/ReadResolutionExtend');
const saveFunctionToHW = require('@novastar/native/api/SaveFunctionToHW');
const sendFunctionToHW = require('@novastar/native/api/SendFunctionToHW');

test('legacy extended resolution reads eight bytes and returns a buffer', async () => {
  const request = readResolutionExtend(42);
  assert.deepEqual([request.destination, request.address, request.length], [42, 0x02200120, 8]);

  const data = Buffer.from([1, 2, 3, 4, 5, 6, 7, 8]);
  const receiver = {
    connection: {
      async send(req) {
        assert.equal(req.length, 8);
        return { data };
      },
    },
  };
  assert.deepEqual(await Session.prototype.ReadResolutionExtend.call(receiver, 42), data);
});

test('legacy low-gray and RGB brightness reads use their original scanner registers', () => {
  assert.equal(addressMapping.ScannerLowGrayAddr, 0x060003ca);
  assert.equal(addressMapping.ScannerLowGreyOccupancy, 1);

  const reads = [
    [getLowGrayPull, 0x060003ca],
    [readRedBrightness, 0x02000002],
    [readGreenBrightness, 0x02000003],
    [readBlueBrightness, 0x02000004],
  ];
  for (const [factory, address] of reads) {
    const req = factory(42, 3, 513);
    assert.deepEqual(
      [req.destination, req.deviceType, req.port, req.rcvIndex, req.address, req.length],
      [42, 1, 3, 513, address, 1],
    );
  }
});

test('legacy hardware function writes preserve the registers, payload, and broadcast flag', () => {
  const send = sendFunctionToHW(42, 3, 513, true, [1, 2, 3]);
  const save = saveFunctionToHW(42, 3, 513, false, Buffer.from([1, 2, 3]));
  for (const [req, address, broadcast] of [[send, 0x020001fc, true], [save, 0x01000011, false]]) {
    assert.deepEqual(
      [req.destination, req.deviceType, req.port, req.rcvIndex, req.address, req.broadcast],
      [42, 1, 3, 513, address, broadcast],
    );
    assert.deepEqual(req.data, Buffer.from([1, 2, 3]));
  }
});

const legacyMethods = [
  'ReadResolutionExtend',
  'GetLowGrayPull',
  'ReadRedBrightness',
  'ReadGreenBrightness',
  'ReadBlueBrightness',
  'SendFunctionToHW',
  'SaveFunctionToHW',
];

for (const extension of ['cts', 'mts']) {
  test(`legacy factories and session methods are deprecated in .${extension} consumers`, () => {
    const filename = path.join(__dirname, `legacy-consumer.${extension}`).split(path.sep).join('/');
    const imports = legacyMethods.map(name => `import ${name} from '@novastar/native/api/${name}';`);
    const references = legacyMethods.flatMap(name => [
      name,
      `factories.create${name}`,
      `native.${name}`,
      `codec.${name}`,
      `codec.try${name}`,
    ]);
    const input = [
      "import type { Duplex } from 'node:stream';",
      "import { type Connection, Session as CodecSession } from '@novastar/codec';",
      "import { Session as NativeSession } from '@novastar/native';",
      "import * as factories from '@novastar/native/api';",
      ...imports,
      'declare const native: NativeSession<Duplex>;',
      'declare const connection: Connection<Duplex>;',
      'const codec = new CodecSession(connection);',
      ...references.map(reference => `${reference};`),
    ].join('\n');
    const options = { module: ts.ModuleKind.NodeNext, noEmit: true, skipLibCheck: true };
    const host = ts.createCompilerHost(options);
    const getSourceFile = host.getSourceFile;
    host.getSourceFile = (name, languageVersion, ...args) =>
      name === filename
        ? ts.createSourceFile(name, input, languageVersion, true)
        : getSourceFile.call(host, name, languageVersion, ...args);

    const program = ts.createProgram([filename], options, host);
    const checker = program.getTypeChecker();
    const source = program.getSourceFile(filename);
    const expressions = source.statements.filter(ts.isExpressionStatement);
    assert.equal(expressions.length, references.length);
    for (const { expression } of expressions) {
      const identifier = ts.isPropertyAccessExpression(expression) ? expression.name : expression;
      const label = expression.getText(source);
      let symbol = checker.getSymbolAtLocation(identifier);
      assert.ok(symbol, `Unresolved symbol for ${label}`);
      if (symbol.flags & ts.SymbolFlags.Alias) symbol = checker.getAliasedSymbol(symbol);
      assert.ok(symbol.getJsDocTags(checker).some(tag => tag.name === 'deprecated'), label);
    }
  });
}
