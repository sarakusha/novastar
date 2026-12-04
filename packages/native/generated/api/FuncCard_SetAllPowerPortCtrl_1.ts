import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import { PowerOperateTypeEnum } from '../PowerOperateType';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    FuncCard_SetAllPowerPortCtrl_1(
      addr: number,
      portAddr: number,
      funcCardAddr: number,
      bBroadcast: boolean,
      powerIndex: number,
      powerCtrleList: Array<PowerOperateTypeEnum>,
    ): Promise<void>;
    tryFuncCard_SetAllPowerPortCtrl_1(
      addr: number,
      portAddr: number,
      funcCardAddr: number,
      powerIndex: number,
      powerCtrleList: Array<PowerOperateTypeEnum>,
    ): Promise<ErrorType | null>;
  }
}
export default function createFuncCard_SetAllPowerPortCtrl_1<Broadcast extends boolean>(
  addr: number,
  portAddr: number,
  funcCardAddr: number,
  bBroadcast: Broadcast,
  powerIndex: number,
  powerCtrleList: Array<PowerOperateTypeEnum>,
): Request<Broadcast> {
  let data: Buffer;
  data = (($powerCtrleList1: Array<PowerOperateTypeEnum>) => {
    let $data1: Buffer | null;
    $data1 = Buffer.alloc($powerCtrleList1.length);
    if ($powerCtrleList1 !== null) {
      for (let $i1 = 0; $i1 < $powerCtrleList1.length; $i1++) {
        $data1.writeUInt8(setterPayload.at($powerCtrleList1, $i1) & 255 & 255, $i1);
      }
    }
    if ($data1 === null) throw new RangeError('Invalid MakeCtrlModeBytes argument');
    return $data1;
  })(powerCtrleList);
  let num: number =
    ((AddressMapping.FuncCard_PowerPortCtrlAddr +
      (Math.imul(powerIndex, AddressMapping.FuncCard_PowerPortCtrlOccupancy) | 0)) >>
      16) &
    65535;
  let num2: number =
    (AddressMapping.FuncCard_PowerPortCtrlAddr +
      (Math.imul(powerIndex, AddressMapping.FuncCard_PowerPortCtrlOccupancy) | 0)) &
    65535;
  if (
    data.length !==
    (Math.imul(
      AddressMapping.FuncCard_PowerPortCtrlOccupancy,
      AddressMapping.FuncCard_PowerPortCtrlNum,
    ) |
      0)
  )
    throw new RangeError('Invalid payload length');
  const req = new Request(data, bBroadcast, 'FuncCard_SetAllPowerPortCtrl_1');
  req.destination = addr;
  req.deviceType = 2 & 255;
  req.port = portAddr;
  req.rcvIndex = funcCardAddr;
  req.address = num * 65536 + num2;
  return req;
}
Session.prototype.FuncCard_SetAllPowerPortCtrl_1 = async function FuncCard_SetAllPowerPortCtrl_1(
  this: Session,
  addr: number,
  portAddr: number,
  funcCardAddr: number,
  bBroadcast: boolean,
  powerIndex: number,
  powerCtrleList: Array<PowerOperateTypeEnum>,
): Promise<void> {
  const req = createFuncCard_SetAllPowerPortCtrl_1(
    addr,
    portAddr,
    funcCardAddr,
    bBroadcast,
    powerIndex,
    powerCtrleList,
  );
  await this.connection.send(req);
};
Session.prototype.tryFuncCard_SetAllPowerPortCtrl_1 =
  async function tryFuncCard_SetAllPowerPortCtrl_1(
    this: Session,
    addr: number,
    portAddr: number,
    funcCardAddr: number,
    powerIndex: number,
    powerCtrleList: Array<PowerOperateTypeEnum>,
  ): Promise<ErrorType | null> {
    const req = createFuncCard_SetAllPowerPortCtrl_1(
      addr,
      portAddr,
      funcCardAddr,
      false,
      powerIndex,
      powerCtrleList,
    );
    return (await this.connection.trySend(req))?.ack ?? null;
  };
