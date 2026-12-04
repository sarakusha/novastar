// noinspection JSUnusedGlobalSymbols
/* eslint-disable camelcase,no-bitwise,class-methods-use-this,no-nested-ternary */
/**
 * @see Automatically generated from ../decompiled/Nova.Equipment.Protocol.TGProtocol.decompiled.cs:3673
 */
import { Buffer } from 'buffer';
import { Duplex } from 'stream';
import { Connection, decodeUIntLE, encodeUIntLE, Request, Session } from '@novastar/codec';
import * as setterPayload from '../lib/common/setterPayload';
import AddressMapping from './AddressMapping';
import AddressMappingScanner from './AddressMappingScanner';
import { AudioControlModeEnum } from './AudioControlMode';
import { AudioFrequencyModeEnum } from './AudioFrequencyMode';
import { BaudRateTypeEnum } from './BaudRateType';
import { BurrnPackTypeEnum } from './BurrnPackType';
import { CardTypeEnum } from './CardType';
import { ChipTypeEnum } from './ChipType';
import { CoefTypeEnum } from './CoefType';
import { CoefficientSourceTypeEnum } from './CoefficientSourceType';
import { CorrectTypeEnum } from './CorrectType';
import { DVIEncryptTypeEnum } from './DVIEncryptType';
import { DataDirectionTypeEnum } from './DataDirectionType';
import { DecodeTypeEnum } from './DecodeType';
import { DeviceStateTypesEnum } from './DeviceStateTypes';
import { DisplayModeTypeEnum } from './DisplayModeType';
import { DviSelectModeEnum } from './DviSelectMode';
import { GhostRemoveModeTypeEnum } from './GhostRemoveModeType';
import { GrayModeTypeEnum } from './GrayModeType';
import { GrayRealizeTypeEnum } from './GrayRealizeType';
import { HDEnableModeEnum } from './HDEnableMode';
import { HDRTypeEnum } from './HDRType';
import { HLGModelEnum } from './HLGModel';
import { HWBrightAdjustTypeEnum } from './HWBrightAdjustType';
import { LowDelayModeEnum } from './LowDelayMode';
import { LowGrayQueryModeEnum } from './LowGrayQueryMode';
import { MCTRL1600DVIEnumEnum } from './MCTRL1600DVIEnum';
import MaxValueInfo from './MaxValueInfo';
import { ModulationModeTypeEnum } from './ModulationModeType';
import { ModuleCascadeDiretionEnum } from './ModuleCascadeDiretion';
import { OEPolarityTypeEnum } from './OEPolarityType';
import { OpticalWorkModeEnum } from './OpticalWorkMode';
import { OutDeviceTypeEnum } from './OutDeviceType';
import { PowerCtrlModeEnum } from './PowerCtrlMode';
import { PowerOperateTypeEnum } from './PowerOperateType';
import { ResetAndSwitchCommandTypeEnum } from './ResetAndSwitchCommandType';
import { ScanTypeEnum } from './ScanType';
import { ScreenDriveTypeEnum } from './ScreenDriveType';
import { ShowTypeWhenPortDisconnectedEnum } from './ShowTypeWhenPortDisconnected';
import { SmartSetModeEnum } from './SmartSetMode';
import { SourceSelectLoadModeEnum } from './SourceSelectLoadMode';
import { SourceSelectModeEnum } from './SourceSelectMode';
import { StandbyModeEnum } from './StandbyMode';
import { TestModeEnum } from './TestMode';
import { VedioSelectModeEnum } from './VedioSelectMode';
import { VirtualModeTypeEnum } from './VirtualModeType';
const makeOutDeviceBytes = (
  outDeviceAddress: number,
  baudRate: BaudRateTypeEnum,
  otherDeviceProtocol?: number[] | Buffer,
): Buffer => {
  if (!otherDeviceProtocol || otherDeviceProtocol.length === 0)
    throw new TypeError('Invalid argument');
  const data = Buffer.alloc(
    AddressMapping.FuncCard_WriteOutDeviceHeaderOccupancy + otherDeviceProtocol.length,
  );
  data[0] = outDeviceAddress;
  data[1] = baudRate;
  const src = Buffer.isBuffer(otherDeviceProtocol)
    ? otherDeviceProtocol
    : Buffer.from(otherDeviceProtocol);
  src.copy(data, AddressMapping.FuncCard_WriteOutDeviceHeaderOccupancy);
  return data;
};
export default class SessionAPI<S extends Duplex> implements Session<S> {
  constructor(readonly connection: Connection<S>) {}
  get isConnected(): boolean {
    return this.connection.isConnected;
  }
  close(): boolean {
    if (!this.connection.isConnected) return false;
    this.connection.close();
    return true;
  }
  pushTimeout(timeout: number): void {
    if (timeout <= 0) throw new TypeError('Invalid timeout');
    this.#timeouts.push(this.connection.timeout);
    this.connection.timeout = timeout;
  }
  popTimeout(): number {
    const timeout = this.#timeouts.pop();
    if (timeout) {
      this.connection.timeout = timeout;
    }
    return timeout ?? this.connection.timeout;
  }
  #timeouts: number[] = [];
  // #3694
  async ReadDeviceType(addr: number): Promise<number> {
    const req = new Request(AddressMapping.CompanyIdOccupancy, 'ReadDeviceType');
    req.destination = addr;
    req.address = AddressMapping.DeviceTypeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #3725
  async ReadCompanyID(addr: number): Promise<number> {
    const req = new Request(AddressMapping.CompanyIdOccupancy, 'ReadCompanyID');
    req.destination = addr;
    req.address = AddressMapping.CompanyIdAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #3745
  async ReadControllerModelId(addr: number): Promise<number> {
    const req = new Request(AddressMapping.ControllerModelIdOccupancy, 'ReadControllerModelId');
    req.destination = addr;
    req.address = AddressMapping.ControllerModelIdAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #3765
  async ReadCommunicationProtocol(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.CommunicationProtocolOccupancy,
      'ReadCommunicationProtocol',
    );
    req.destination = addr;
    req.address = AddressMapping.CommunicationProtocolAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #3785
  async ReadLanguageLibraryFlag(addr: number): Promise<number> {
    const req = new Request(AddressMapping.LanguageLibraryFlagOccupancy, 'ReadLanguageLibraryFlag');
    req.destination = addr;
    req.address = AddressMapping.LanguageLibraryFlagAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #3810
  async ReadControllerSnHigh(addr: number): Promise<Buffer> {
    const req = new Request(AddressMapping.ControllerSnHighOccupancy, 'ReadControllerSnHigh');
    req.destination = addr;
    req.address = AddressMapping.ControllerSnHighAddr;
    return (await this.connection.send(req)).data;
  }
  // #3832
  async SetControllerSnHigh(addr: number, controllerSnHigh: number[] | Buffer): Promise<void> {
    if (controllerSnHigh.length !== AddressMapping.ControllerSnHighOccupancy)
      throw new TypeError(`Invalid buffer size: ${controllerSnHigh.length}`);
    const req = new Request(controllerSnHigh, false, 'SetControllerSnHigh');
    req.destination = addr;
    req.address = AddressMapping.ControllerSnHighAddr;
    await this.connection.send(req);
  }
  // #3841
  async ReadLicenseInfo(addr: number): Promise<Buffer> {
    const req = new Request(AddressMapping.LicenseInfoOccupancy, 'ReadLicenseInfo');
    req.destination = addr;
    req.address = AddressMapping.LicenseInfoAddr;
    return (await this.connection.send(req)).data;
  }
  // #3863
  async ReadSortOrder(addr: number): Promise<number> {
    const req = new Request(AddressMapping.SortOrderOccupancy, 'ReadSortOrder');
    req.destination = addr;
    req.address = AddressMapping.SortOrderAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #3883
  async SetSortOrder(addr: number, bBroadcast: boolean, sortOrder: number): Promise<void> {
    const $data = encodeUIntLE(sortOrder, AddressMapping.SortOrderOccupancy);
    const req = new Request($data, bBroadcast, 'SetSortOrder');
    req.destination = addr;
    req.address = AddressMapping.SortOrderAddr;
    await this.connection.send(req);
  }
  // #3894
  async ReadSaveSendCardsParameters(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.SaveSendCardsParametersOccupancy,
      'ReadSaveSendCardsParameters',
    );
    req.destination = addr;
    req.address = AddressMapping.SaveSendCardsParametersAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #3914
  async SetSaveSendCardsParameters(
    addr: number,
    bBroadcast: boolean,
    saveSendCardsParameters: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      saveSendCardsParameters,
      AddressMapping.SaveSendCardsParametersOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetSaveSendCardsParameters');
    req.destination = addr;
    req.address = AddressMapping.SaveSendCardsParametersAddr;
    await this.connection.send(req);
  }
  // #3925
  async ReadReturnFactoryValues(addr: number): Promise<number> {
    const req = new Request(AddressMapping.ReturnFactoryValuesOccupancy, 'ReadReturnFactoryValues');
    req.destination = addr;
    req.address = AddressMapping.ReturnFactoryValuesAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #3945
  async SetReturnFactoryValues(
    addr: number,
    bBroadcast: boolean,
    returnFactoryValues: number,
  ): Promise<void> {
    const $data = encodeUIntLE(returnFactoryValues, AddressMapping.SortOrderOccupancy);
    const req = new Request($data, bBroadcast, 'SetReturnFactoryValues');
    req.destination = addr;
    req.address = AddressMapping.ReturnFactoryValuesAddr;
    await this.connection.send(req);
  }
  // #3956
  async ReadTestPoint(addr: number): Promise<number> {
    const req = new Request(AddressMapping.TestPointOccupancy, 'ReadTestPoint');
    req.destination = addr;
    req.address = AddressMapping.TestPointAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #3976
  async SetTestPoint(addr: number, bBroadcast: boolean, testPoint: number): Promise<void> {
    const $data = encodeUIntLE(testPoint, AddressMapping.SortOrderOccupancy);
    const req = new Request($data, bBroadcast, 'SetTestPoint');
    req.destination = addr;
    req.address = AddressMapping.SortOrderAddr;
    await this.connection.send(req);
  }
  // #3987
  async ReadSenderFunctionInfo(addr: number): Promise<Buffer> {
    const req = new Request(AddressMapping.SenderFunctionOccupancy, 'ReadSenderFunctionInfo');
    req.destination = addr;
    req.address = AddressMapping.SenderFunctionAddr;
    return (await this.connection.send(req)).data;
  }
  // #3996
  async ReadSenderABLInfo(addr: number): Promise<Buffer> {
    const req = new Request(AddressMapping.SenderABLOccupancy, 'ReadSenderABLInfo');
    req.destination = addr;
    req.address = AddressMapping.SenderABLtionAddr;
    return (await this.connection.send(req)).data;
  }
  // #4005
  async SetSenderABLParmsState(
    addr: number,
    bBroadcast: boolean,
    info: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(info, bBroadcast, 'SetSenderABLParmsState');
    req.destination = addr;
    req.address = AddressMapping.SenderABLtionAddr;
    await this.connection.send(req);
  }
  // #4014
  async SetSenderScrenPeakLum(
    addr: number,
    bBroadcast: boolean,
    info: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(info, bBroadcast, 'SetSenderScrenPeakLum');
    req.destination = addr;
    req.address = AddressMapping.ScrenPeakLumAddr;
    await this.connection.send(req);
  }
  // #4023
  async SetSender_ImageEnState(addr: number, bBroadcast: boolean, info: number): Promise<void> {
    const req = new Request([info], bBroadcast, 'SetSender_ImageEnState');
    req.destination = addr;
    req.address = AddressMapping.SenderABLOpreationAddr;
    await this.connection.send(req);
  }
  // #4034
  async SetSender_EDEState(addr: number, bBroadcast: boolean, info: number): Promise<void> {
    const req = new Request([info], bBroadcast, 'SetSender_EDEState');
    req.destination = addr;
    req.address = AddressMapping.SenderEDEOpreationAddr;
    await this.connection.send(req);
  }
  // #4045
  async ReadControllerPhysical(addr: number): Promise<number> {
    const req = new Request(AddressMapping.ControllerPhysicalOccupancy, 'ReadControllerPhysical');
    req.destination = addr;
    req.address = AddressMapping.ControllerPhysicalAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #4065
  async ReadTemperature(addr: number): Promise<number> {
    const req = new Request(AddressMapping.TemperatureOccupancy, 'ReadTemperature');
    req.destination = addr;
    req.address = AddressMapping.TemperatureAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #4085
  async ReadHumidity(addr: number): Promise<number> {
    const req = new Request(AddressMapping.HumidityOccupancy, 'ReadHumidity');
    req.destination = addr;
    req.address = AddressMapping.HumidityAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #4105
  async ReadFan(addr: number): Promise<number> {
    const req = new Request(AddressMapping.FanOccupancy, 'ReadFan');
    req.destination = addr;
    req.address = AddressMapping.FanAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #4125
  async SetFieldRateMode(addr: number, bBroadcast: boolean, fieldRateMode: number): Promise<void> {
    const $data = encodeUIntLE(fieldRateMode, AddressMapping.FieldRateModeOccupancy);
    const req = new Request($data, bBroadcast, 'SetFieldRateMode');
    req.destination = addr;
    req.address = AddressMapping.FieldRateModeAddr;
    await this.connection.send(req);
  }
  // #4135
  async ReadFieldRateMode(addr: number): Promise<number> {
    const req = new Request(AddressMapping.FieldRateModeOccupancy, 'ReadFieldRateMode');
    req.destination = addr;
    req.address = AddressMapping.FieldRateModeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #4155
  async ReadFieldRate(addr: number): Promise<number> {
    const req = new Request(AddressMapping.SetFieldRateOccupancy, 'ReadFieldRate');
    req.destination = addr;
    req.address = AddressMapping.SetFieldRateAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #4175
  async SetFieldRate(addr: number, bBroadcast: boolean, setFieldRate: number): Promise<void> {
    const $data = encodeUIntLE(setFieldRate, AddressMapping.SetFieldRateOccupancy);
    const req = new Request($data, bBroadcast, 'SetFieldRate');
    req.destination = addr;
    req.address = AddressMapping.SetFieldRateAddr;
    await this.connection.send(req);
  }
  // #4185
  async ReadAudioControl(addr: number): Promise<number> {
    const req = new Request(AddressMapping.AudioControlOccupancy, 'ReadAudioControl');
    req.destination = addr;
    req.address = AddressMapping.AudioControlAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #4205
  async SetAudioControl(addr: number, bBroadcast: boolean, audioControl: number): Promise<void> {
    const $data = encodeUIntLE(audioControl, AddressMapping.AudioControlOccupancy);
    const req = new Request($data, bBroadcast, 'SetAudioControl');
    req.destination = addr;
    req.address = AddressMapping.AudioControlAddr;
    await this.connection.send(req);
  }
  // #4233
  async SetAudioControl_1(
    addr: number,
    bBroadcast: boolean,
    audioCtrlMode: AudioControlModeEnum,
  ): Promise<void> {
    const $data = encodeUIntLE(audioCtrlMode, AddressMapping.AudioControlOccupancy);
    const req = new Request($data, bBroadcast, 'SetAudioControl_1');
    req.destination = addr;
    req.address = AddressMapping.AudioControlAddr;
    await this.connection.send(req);
  }
  // #4244
  async Sender_ReadActiveSourceType(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.ActiveSourceTypeOccupancy,
      'Sender_ReadActiveSourceType',
    );
    req.destination = addr;
    req.address = AddressMapping.ActiveSourceTypeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #4271
  async Sender_SetSourceType(
    addr: number,
    bBroadcast: boolean,
    sourceMode: SourceSelectModeEnum,
  ): Promise<void> {
    const $data = encodeUIntLE(sourceMode, AddressMapping.AudioControlOccupancy);
    const req = new Request($data, bBroadcast, 'Sender_SetSourceType');
    req.destination = addr;
    req.address = AddressMapping.SetSourceTypeAddr;
    await this.connection.send(req);
  }
  // #4282
  async Sender_ReadDVIModeSettingType(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.DVIModeSettingAddrOccupancy,
      'Sender_ReadDVIModeSettingType',
    );
    req.destination = addr;
    req.address = AddressMapping.DVIModeSettingAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #4307
  async ReadIoControl(addr: number): Promise<number> {
    const req = new Request(AddressMapping.IoControlOccupancy, 'ReadIoControl');
    req.destination = addr;
    req.address = AddressMapping.IoControlAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #4327
  async SetIoControl(addr: number, bBroadcast: boolean, ioControl: number): Promise<void> {
    const $data = encodeUIntLE(ioControl, AddressMapping.IoControlOccupancy);
    const req = new Request($data, bBroadcast, 'SetIoControl');
    req.destination = addr;
    req.address = AddressMapping.IoControlAddr;
    await this.connection.send(req);
  }
  // #4337
  async ReadSenderBrightnessLux(addr: number): Promise<number> {
    const req = new Request(AddressMapping.BrightnessOccupancy, 'ReadSenderBrightnessLux');
    req.destination = addr;
    req.address = AddressMapping.BrightnessAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #4369
  async ReadRtco(addr: number): Promise<Buffer> {
    const req = new Request(AddressMapping.RtcoOccupancy, 'ReadRtco');
    req.destination = addr;
    req.address = AddressMapping.RtcoAddr;
    return (await this.connection.send(req)).data;
  }
  // #4391
  async SetRtco(addr: number, bBroadcast: boolean, rtco: number[] | Buffer): Promise<void> {
    if (rtco.length !== AddressMapping.RtcoOccupancy)
      throw new TypeError(`Invalid buffer size: ${rtco.length}`);
    const req = new Request(rtco, bBroadcast, 'SetRtco');
    req.destination = addr;
    req.address = AddressMapping.RtcoAddr;
    await this.connection.send(req);
  }
  // #4405
  async ReadIsSerdes(addr: number): Promise<number> {
    const req = new Request(AddressMapping.SerdesEnableOccupancy, 'ReadIsSerdes');
    req.destination = addr;
    req.address = AddressMapping.SerdesEnableAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #4432
  async SetIsSerdes(addr: number, bBroadcast: boolean, IsSerdes: boolean): Promise<void> {
    const req = new Request(IsSerdes ? [1] : [0], bBroadcast, 'SetIsSerdes');
    req.destination = addr;
    req.address = AddressMapping.SerdesEnableAddr;
    await this.connection.send(req);
  }
  // #4450
  async ReadIsHasDVI(addr: number): Promise<number> {
    const req = new Request(AddressMapping.IsHasDVISignalOccupancy, 'ReadIsHasDVI');
    req.destination = addr;
    req.address = AddressMapping.IsHasDVISignalAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #4477
  async ReadMasterOrSlave(addr: number): Promise<number> {
    const req = new Request(AddressMapping.MasterOrSlaveOccupancy, 'ReadMasterOrSlave');
    req.destination = addr;
    req.address = AddressMapping.MasterOrSlaveAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #4497
  async SetMasterOrSlave(
    addr: number,
    bBroadcast: boolean,
    masterOrSlaveBytes: number[] | Buffer,
  ): Promise<void> {
    if (masterOrSlaveBytes.length !== AddressMapping.MasterOrSlaveOccupancy)
      throw new TypeError(`Invalid buffer size: ${masterOrSlaveBytes.length}`);
    const req = new Request(masterOrSlaveBytes, bBroadcast, 'SetMasterOrSlave');
    req.destination = addr;
    req.address = AddressMapping.MasterOrSlaveAddr;
    await this.connection.send(req);
  }
  // #4506
  async ReadMasterOrSlaveNext(addr: number): Promise<number> {
    const req = new Request(AddressMapping.MasterOrSlaveOccupancy, 'ReadMasterOrSlaveNext');
    req.destination = addr;
    req.address = AddressMapping.MasterOrSlaveNewAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #4526
  async SetMasterOrSlaveNext(
    addr: number,
    bBroadcast: boolean,
    masterOrSlaveBytes: number[] | Buffer,
  ): Promise<void> {
    if (masterOrSlaveBytes.length !== AddressMapping.MasterOrSlaveOccupancy)
      throw new TypeError(`Invalid buffer size: ${masterOrSlaveBytes.length}`);
    const req = new Request(masterOrSlaveBytes, bBroadcast, 'SetMasterOrSlaveNext');
    req.destination = addr;
    req.address = AddressMapping.MasterOrSlaveNewAddr;
    await this.connection.send(req);
  }
  // #4535
  async ReadMasterOrSlaveAllData(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Sender_AllDataSpaceOccupancy,
      'ReadMasterOrSlaveAllData',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_AllDataAddr;
    return (await this.connection.send(req)).data;
  }
  SetMasterOrSlave_1 = (): void => {
    throw new TypeError('Not implemented');
  };
  // #4638
  async SetMasterOrSlaveNew16Addr(
    addr: number,
    bBroadcast: boolean,
    masterOrSlaveBytes: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(masterOrSlaveBytes, bBroadcast, 'SetMasterOrSlaveNew16Addr');
    req.destination = addr;
    req.address = AddressMapping.MasterOrSlaveNew16Addr;
    await this.connection.send(req);
  }
  // #4648
  async SetMasterOrSlaveNew32Addr(
    addr: number,
    bBroadcast: boolean,
    masterOrSlaveBytes: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(masterOrSlaveBytes, bBroadcast, 'SetMasterOrSlaveNew32Addr');
    req.destination = addr;
    req.address = AddressMapping.MasterOrSlaveNew32Addr;
    await this.connection.send(req);
  }
  // #4658
  async ReadDVI0FieldRate(addr: number): Promise<number> {
    const req = new Request(AddressMapping.DVI0FieldRateOccupancy, 'ReadDVI0FieldRate');
    req.destination = addr;
    req.address = AddressMapping.DVI0FieldRateAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #4678
  async ReadDVI1FieldRate(addr: number): Promise<number> {
    const req = new Request(AddressMapping.DVI1FieldRateOccupancy, 'ReadDVI1FieldRate');
    req.destination = addr;
    req.address = AddressMapping.DVI1FieldRateAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #4698
  async ReadHoldTime(addr: number): Promise<number> {
    const req = new Request(AddressMapping.HoldTimeOccupancy, 'ReadHoldTime');
    req.destination = addr;
    req.address = AddressMapping.HoldTimeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #4718
  async SetHoldTime(addr: number, bBroadcast: boolean, holdTimeSec: number): Promise<void> {
    const $data = encodeUIntLE(holdTimeSec, AddressMapping.HoldTimeOccupancy);
    const req = new Request($data, bBroadcast, 'SetHoldTime');
    req.destination = addr;
    req.address = AddressMapping.HoldTimeAddr;
    await this.connection.send(req);
  }
  // #4728
  async ReadIsHasGenLock(addr: number): Promise<number> {
    const req = new Request(AddressMapping.IsHasGenLockOccupancy, 'ReadIsHasGenLock');
    req.destination = addr;
    req.address = AddressMapping.IsHasGenLockAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #4755
  async ReadDviMode(addr: number): Promise<number> {
    const req = new Request(AddressMapping.DviModeOccupancy, 'ReadDviMode');
    req.destination = addr;
    req.address = AddressMapping.DviModeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #4775
  async SetDviMode(addr: number, bBroadcast: boolean, dviMode: number): Promise<void> {
    const $data = encodeUIntLE(dviMode, AddressMapping.DviModeOccupancy);
    const req = new Request($data, bBroadcast, 'SetDviMode');
    req.destination = addr;
    req.address = AddressMapping.DviModeAddr;
    await this.connection.send(req);
  }
  // #4801
  async SetDviMode_1(
    addr: number,
    bBroadcast: boolean,
    dviMode: VedioSelectModeEnum,
  ): Promise<void> {
    const $data = encodeUIntLE(
      dviMode !== VedioSelectModeEnum.Manual ? 255 : 90,
      AddressMapping.DviModeOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetDviMode_1');
    req.destination = addr;
    req.address = AddressMapping.DviModeAddr;
    await this.connection.send(req);
  }
  // #4813
  async ReadDviSelect(addr: number): Promise<number> {
    const req = new Request(AddressMapping.DviSelectOccupancy, 'ReadDviSelect');
    req.destination = addr;
    req.address = AddressMapping.DviSelectAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #4833
  async SetDviSelect(addr: number, bBroadcast: boolean, dviSelect: number): Promise<void> {
    const $data = encodeUIntLE(dviSelect, AddressMapping.DviSelectOccupancy);
    const req = new Request($data, bBroadcast, 'SetDviSelect');
    req.destination = addr;
    req.address = AddressMapping.DviSelectAddr;
    await this.connection.send(req);
  }
  // #4866
  async SetDviSelect_1(
    addr: number,
    bBroadcast: boolean,
    dviSelectMode: DviSelectModeEnum,
  ): Promise<void> {
    const $data = encodeUIntLE(dviSelectMode, AddressMapping.DviSelectOccupancy);
    const req = new Request($data, bBroadcast, 'SetDviSelect_1');
    req.destination = addr;
    req.address = AddressMapping.DviSelectAddr;
    await this.connection.send(req);
  }
  // #4877
  async ReadSourceSingalState(addr: number): Promise<number> {
    const req = new Request(AddressMapping.SourceSingalStateOccupancy, 'ReadSourceSingalState');
    req.destination = addr;
    req.address = AddressMapping.SourceSingalStateAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #4897
  async ReadSelectSingalType(addr: number): Promise<number> {
    const req = new Request(AddressMapping.SelectSingalTypeOccupancy, 'ReadSelectSingalType');
    req.destination = addr;
    req.address = AddressMapping.SourceSelectSingalBitAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #4917
  async ReadDviWidth(addr: number, index: number): Promise<number> {
    const req = new Request(AddressMapping.DviWidthOccupancy, 'ReadDviWidth');
    req.destination = addr;
    req.address = AddressMapping.DviWidthAddr + AddressMapping.DviOccupancy * index;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #4939
  async SetDviWidth(
    addr: number,
    bBroadcast: boolean,
    dviWidth: number,
    index: number,
  ): Promise<void> {
    const $data = encodeUIntLE(dviWidth, AddressMapping.DviWidthOccupancy);
    const req = new Request($data, bBroadcast, 'SetDviWidth');
    req.destination = addr;
    req.address = AddressMapping.DviWidthAddr + AddressMapping.DviOccupancy * index;
    await this.connection.send(req);
  }
  // #4949
  async SetRealDviWidth(addr: number, bBroadcast: boolean, dviWidth: number): Promise<void> {
    const $data = encodeUIntLE(dviWidth, AddressMapping.RealDviWidthOccupancy);
    const req = new Request($data, bBroadcast, 'SetRealDviWidth');
    req.destination = addr;
    req.address = AddressMapping.RealDviWidthAddr;
    await this.connection.send(req);
  }
  // #4959
  async ReadDviHeight(addr: number, index: number): Promise<number> {
    const req = new Request(AddressMapping.DviHeightOccupancy, 'ReadDviHeight');
    req.destination = addr;
    req.address = AddressMapping.DviHeightAddr + AddressMapping.DviOccupancy * index;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #4981
  async SetDviHeight(
    addr: number,
    bBroadcast: boolean,
    dvi0Height: number,
    index: number,
  ): Promise<void> {
    const $data = encodeUIntLE(dvi0Height, AddressMapping.DviHeightOccupancy);
    const req = new Request($data, bBroadcast, 'SetDviHeight');
    req.destination = addr;
    req.address = AddressMapping.DviHeightAddr + AddressMapping.DviOccupancy * index;
    await this.connection.send(req);
  }
  // #4991
  async ReadDviOffsetX(addr: number, index: number): Promise<number> {
    const req = new Request(AddressMapping.DviOffsetXOccupancy, 'ReadDviOffsetX');
    req.destination = addr;
    req.address = AddressMapping.DviOffsetXAddr + AddressMapping.DviOccupancy * index;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #5013
  async SetDviOffsetX(
    addr: number,
    bBroadcast: boolean,
    dviOffsetX: number,
    index: number,
  ): Promise<void> {
    const $data = encodeUIntLE(dviOffsetX, AddressMapping.DviOffsetXOccupancy);
    const req = new Request($data, bBroadcast, 'SetDviOffsetX');
    req.destination = addr;
    req.address = AddressMapping.DviOffsetXAddr + AddressMapping.DviOccupancy * index;
    await this.connection.send(req);
  }
  // #5023
  async ReadDviOffsetY(addr: number, index: number): Promise<number> {
    const req = new Request(AddressMapping.DviOffsetYOccupancy, 'ReadDviOffsetY');
    req.destination = addr;
    req.address = AddressMapping.DviOffsetYAddr + AddressMapping.DviOccupancy * index;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #5045
  async SetDviOffsetY(
    addr: number,
    bBroadcast: boolean,
    dviOffsetY: number,
    index: number,
  ): Promise<void> {
    const $data = encodeUIntLE(dviOffsetY, AddressMapping.DviOffsetYOccupancy);
    const req = new Request($data, bBroadcast, 'SetDviOffsetY');
    req.destination = addr;
    req.address = AddressMapping.DviOffsetYAddr + AddressMapping.DviOccupancy * index;
    await this.connection.send(req);
  }
  // #5055
  async ReadDvi1Dvi0OffsetX(addr: number): Promise<number> {
    const req = new Request(AddressMapping.Dvi1Dvi0OffsetXOccupancy, 'ReadDvi1Dvi0OffsetX');
    req.destination = addr;
    req.address = AddressMapping.Dvi1Dvi0OffsetXAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #5075
  async SetDvi1Dvi0OffsetX(
    addr: number,
    bBroadcast: boolean,
    dvi1Dvi0OffsetX: number,
  ): Promise<void> {
    const $data = encodeUIntLE(dvi1Dvi0OffsetX, AddressMapping.Dvi1Dvi0OffsetXOccupancy);
    const req = new Request($data, bBroadcast, 'SetDvi1Dvi0OffsetX');
    req.destination = addr;
    req.address = AddressMapping.Dvi1Dvi0OffsetXAddr;
    await this.connection.send(req);
  }
  // #5085
  async ReadDvi1Dvi0OffsetY(addr: number): Promise<number> {
    const req = new Request(AddressMapping.Dvi1Dvi0OffsetYOccupancy, 'ReadDvi1Dvi0OffsetY');
    req.destination = addr;
    req.address = AddressMapping.Dvi1Dvi0OffsetYAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #5105
  async SetDvi1Dvi0OffsetY(
    addr: number,
    bBroadcast: boolean,
    dvi1Dvi0OffsetY: number,
  ): Promise<void> {
    const $data = encodeUIntLE(dvi1Dvi0OffsetY, AddressMapping.Dvi1Dvi0OffsetYOccupancy);
    const req = new Request($data, bBroadcast, 'SetDvi1Dvi0OffsetY');
    req.destination = addr;
    req.address = AddressMapping.Dvi1Dvi0OffsetYAddr;
    await this.connection.send(req);
  }
  // #5115
  async SetSenderCardSmartSetMode(
    addr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBroadcast, 'SetSenderCardSmartSetMode');
    req.destination = addr;
    req.address = AddressMapping.SenderCardSmartSetModeAddr;
    await this.connection.send(req);
  }
  // #5124
  async ReadPortEnable(addr: number, index: number): Promise<number> {
    let num: number;
    let num2: number;
    if (index >= AddressMapping.New32PortOccupancy) {
      num =
        ((AddressMapping.PortEnableNext32Addr +
          (Math.imul(
            AddressMapping.PortOccupancy,
            (index - AddressMapping.New32PortOccupancy) | 0,
          ) |
            0)) >>
          16) &
        65535;
      num2 =
        (AddressMapping.PortEnableNext32Addr +
          (Math.imul(
            AddressMapping.PortOccupancy,
            (index - AddressMapping.New32PortOccupancy) | 0,
          ) |
            0)) &
        65535;
    } else {
      if (index >= AddressMapping.New16PortOccupancy) {
        num =
          ((AddressMapping.PortEnableNext16Addr +
            (Math.imul(
              AddressMapping.PortOccupancy,
              (index - AddressMapping.New16PortOccupancy) | 0,
            ) |
              0)) >>
            16) &
          65535;
        num2 =
          (AddressMapping.PortEnableNext16Addr +
            (Math.imul(
              AddressMapping.PortOccupancy,
              (index - AddressMapping.New16PortOccupancy) | 0,
            ) |
              0)) &
          65535;
      } else {
        if (index >= AddressMapping.NewPortOccupancy) {
          num =
            ((AddressMapping.PortEnableNextAddr +
              (Math.imul(
                AddressMapping.PortOccupancy,
                (index - AddressMapping.NewPortOccupancy) | 0,
              ) |
                0)) >>
              16) &
            65535;
          num2 =
            (AddressMapping.PortEnableNextAddr +
              (Math.imul(
                AddressMapping.PortOccupancy,
                (index - AddressMapping.NewPortOccupancy) | 0,
              ) |
                0)) &
            65535;
        } else {
          num =
            ((AddressMapping.PortEnableAddr +
              (Math.imul(AddressMapping.PortOccupancy, index) | 0)) >>
              16) &
            65535;
          num2 =
            (AddressMapping.PortEnableAddr + (Math.imul(AddressMapping.PortOccupancy, index) | 0)) &
            65535;
        }
      }
    }
    const req = new Request(AddressMapping.PortEnableOccupancy, 'ReadPortEnable');
    req.destination = addr;
    req.address = num * 65536 + num2;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #5174
  async SetPortEnable(
    addr: number,
    bBroadcast: boolean,
    portEnable: number,
    index: number,
  ): Promise<void> {
    const $data = encodeUIntLE(portEnable, AddressMapping.PortEnableOccupancy);
    let num: number;
    let num2: number;
    if (index >= AddressMapping.New32PortOccupancy) {
      num =
        ((AddressMapping.PortEnableNext32Addr +
          (Math.imul(
            AddressMapping.PortOccupancy,
            (index - AddressMapping.New32PortOccupancy) | 0,
          ) |
            0)) >>
          16) &
        65535;
      num2 =
        (AddressMapping.PortEnableNext32Addr +
          (Math.imul(
            AddressMapping.PortOccupancy,
            (index - AddressMapping.New32PortOccupancy) | 0,
          ) |
            0)) &
        65535;
    } else {
      if (index >= AddressMapping.New16PortOccupancy) {
        num =
          ((AddressMapping.PortEnableNext16Addr +
            (Math.imul(
              AddressMapping.PortOccupancy,
              (index - AddressMapping.New16PortOccupancy) | 0,
            ) |
              0)) >>
            16) &
          65535;
        num2 =
          (AddressMapping.PortEnableNext16Addr +
            (Math.imul(
              AddressMapping.PortOccupancy,
              (index - AddressMapping.New16PortOccupancy) | 0,
            ) |
              0)) &
          65535;
      } else {
        if (index >= AddressMapping.NewPortOccupancy) {
          num =
            ((AddressMapping.PortEnableNextAddr +
              (Math.imul(
                AddressMapping.PortOccupancy,
                (index - AddressMapping.NewPortOccupancy) | 0,
              ) |
                0)) >>
              16) &
            65535;
          num2 =
            (AddressMapping.PortEnableNextAddr +
              (Math.imul(
                AddressMapping.PortOccupancy,
                (index - AddressMapping.NewPortOccupancy) | 0,
              ) |
                0)) &
            65535;
        } else {
          num =
            ((AddressMapping.PortEnableAddr +
              (Math.imul(AddressMapping.PortOccupancy, index) | 0)) >>
              16) &
            65535;
          num2 =
            (AddressMapping.PortEnableAddr + (Math.imul(AddressMapping.PortOccupancy, index) | 0)) &
            65535;
        }
      }
    }
    const req = new Request($data, bBroadcast, 'SetPortEnable');
    req.destination = addr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #5204
  async ReadNewPortEnable(addr: number, index: number): Promise<number> {
    const req = new Request(AddressMapping.PortEnableOccupancy, 'ReadNewPortEnable');
    req.destination = addr;
    req.address =
      AddressMapping.PortEnableNextAddr +
      AddressMapping.PortOccupancy * (index - AddressMapping.NewPortOccupancy);
    return decodeUIntLE(await this.connection.send(req));
  }
  // #5226
  async SetNewPortEnable(
    addr: number,
    bBroadcast: boolean,
    portEnable: number,
    index: number,
  ): Promise<void> {
    const $data = encodeUIntLE(portEnable, AddressMapping.PortEnableOccupancy);
    const req = new Request($data, bBroadcast, 'SetNewPortEnable');
    req.destination = addr;
    req.address =
      AddressMapping.PortEnableNextAddr +
      AddressMapping.PortOccupancy * (index - AddressMapping.NewPortOccupancy);
    await this.connection.send(req);
  }
  // #5236
  async ReadAllPortEnable(addr: number): Promise<Buffer> {
    const req = new Request(AddressMapping.Sender_AllDataSpaceOccupancy, 'ReadAllPortEnable');
    req.destination = addr;
    req.address = AddressMapping.Sender_AllDataAddr;
    return (await this.connection.send(req)).data;
  }
  // #5272
  async SetPortEnable_1(
    addr: number,
    bBroadcast: boolean,
    portEnable: number[] | Buffer,
    portIndex: number,
  ): Promise<void> {
    if (portEnable.length !== AddressMapping.MasterOrSlaveSetOccupancy)
      throw new TypeError(`Invalid buffer size: ${portEnable.length}`);
    let num: number = AddressMapping.PortEnableAddr;
    if (portIndex >= AddressMapping.New32PortOccupancy) {
      num = AddressMapping.PortEnableNext32Addr;
    } else {
      if (portIndex >= AddressMapping.New16PortOccupancy) {
        num = AddressMapping.PortEnableNext16Addr;
      } else {
        if (portIndex >= AddressMapping.NewPortOccupancy) {
          num = AddressMapping.PortEnableNextAddr;
        }
      }
    }
    switch (portIndex) {
      case 0:
        num = (num + ((Math.imul(portIndex, 9) | 0) >>> 0)) >>> 0;
        break;
      case 1:
        num = (num + ((Math.imul(portIndex, 9) | 0) >>> 0)) >>> 0;
        break;
      case 2:
        num = (num + ((Math.imul(portIndex, 9) | 0) >>> 0)) >>> 0;
        break;
      case 3:
        num = (num + ((Math.imul(portIndex, 9) | 0) >>> 0)) >>> 0;
        break;
      case 4:
        num = (num + ((Math.imul((portIndex - 4) | 0, 9) | 0) >>> 0)) >>> 0;
        break;
      case 5:
        num = (num + ((Math.imul((portIndex - 4) | 0, 9) | 0) >>> 0)) >>> 0;
        break;
      case 6:
        num = (num + ((Math.imul((portIndex - 4) | 0, 9) | 0) >>> 0)) >>> 0;
        break;
      case 7:
        num = (num + ((Math.imul((portIndex - 4) | 0, 9) | 0) >>> 0)) >>> 0;
        break;
      case 8:
      case 9:
      case 10:
      case 11:
      case 12:
      case 13:
      case 14:
      case 15:
        num =
          (num +
            ((Math.imul(
              (portIndex - AddressMapping.New16PortOccupancy) | 0,
              AddressMapping.PortOccupancy,
            ) |
              0) >>>
              0)) >>>
          0;
        break;
      default:
        num =
          (num +
            ((Math.imul(
              (portIndex - AddressMapping.New32PortOccupancy) | 0,
              AddressMapping.PortOccupancy,
            ) |
              0) >>>
              0)) >>>
          0;
        break;
    }
    let num2: number = (num >>> 16) & 65535;
    let num3: number = num & 65535;
    const req = new Request(portEnable, bBroadcast, 'SetPortEnable_1');
    req.destination = addr;
    req.address = num2 * 65536 + num3;
    await this.connection.send(req);
  }
  // #5334
  async ReadPortWidth(addr: number, index: number): Promise<number> {
    let num: number;
    let num2: number;
    if (index >= AddressMapping.New32PortOccupancy) {
      num =
        ((AddressMapping.PortWidthNew32Addr +
          (Math.imul(
            AddressMapping.PortOccupancy,
            (index - AddressMapping.New32PortOccupancy) | 0,
          ) |
            0)) >>
          16) &
        65535;
      num2 =
        (AddressMapping.PortWidthNew32Addr +
          (Math.imul(
            AddressMapping.PortOccupancy,
            (index - AddressMapping.New32PortOccupancy) | 0,
          ) |
            0)) &
        65535;
    } else {
      if (index >= AddressMapping.New16PortOccupancy) {
        num =
          ((AddressMapping.PortWidthNew16Addr +
            (Math.imul(
              AddressMapping.PortOccupancy,
              (index - AddressMapping.New16PortOccupancy) | 0,
            ) |
              0)) >>
            16) &
          65535;
        num2 =
          (AddressMapping.PortWidthNew16Addr +
            (Math.imul(
              AddressMapping.PortOccupancy,
              (index - AddressMapping.New16PortOccupancy) | 0,
            ) |
              0)) &
          65535;
      } else {
        if (index >= AddressMapping.NewPortOccupancy) {
          num =
            ((AddressMapping.PortWidthNewAddr +
              (Math.imul(
                AddressMapping.PortOccupancy,
                (index - AddressMapping.NewPortOccupancy) | 0,
              ) |
                0)) >>
              16) &
            65535;
          num2 =
            (AddressMapping.PortWidthNewAddr +
              (Math.imul(
                AddressMapping.PortOccupancy,
                (index - AddressMapping.NewPortOccupancy) | 0,
              ) |
                0)) &
            65535;
        } else {
          num =
            ((AddressMapping.PortWidthAddr +
              (Math.imul(AddressMapping.PortOccupancy, index) | 0)) >>
              16) &
            65535;
          num2 =
            (AddressMapping.PortWidthAddr + (Math.imul(AddressMapping.PortOccupancy, index) | 0)) &
            65535;
        }
      }
    }
    const req = new Request(AddressMapping.PortWidthOccupancy, 'ReadPortWidth');
    req.destination = addr;
    req.address = num * 65536 + num2;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #5384
  async SetPortWidth(
    addr: number,
    bBroadcast: boolean,
    portWidth: number,
    index: number,
  ): Promise<void> {
    const $data = encodeUIntLE(portWidth, AddressMapping.PortWidthOccupancy);
    let num: number;
    let num2: number;
    if (index >= AddressMapping.New32PortOccupancy) {
      num =
        ((AddressMapping.PortWidthNew32Addr +
          (Math.imul(
            AddressMapping.PortOccupancy,
            (index - AddressMapping.New32PortOccupancy) | 0,
          ) |
            0)) >>
          16) &
        65535;
      num2 =
        (AddressMapping.PortWidthNew32Addr +
          (Math.imul(
            AddressMapping.PortOccupancy,
            (index - AddressMapping.New32PortOccupancy) | 0,
          ) |
            0)) &
        65535;
    } else {
      if (index >= AddressMapping.New16PortOccupancy) {
        num =
          ((AddressMapping.PortWidthNew16Addr +
            (Math.imul(
              AddressMapping.PortOccupancy,
              (index - AddressMapping.New16PortOccupancy) | 0,
            ) |
              0)) >>
            16) &
          65535;
        num2 =
          (AddressMapping.PortWidthNew16Addr +
            (Math.imul(
              AddressMapping.PortOccupancy,
              (index - AddressMapping.New16PortOccupancy) | 0,
            ) |
              0)) &
          65535;
      } else {
        if (index >= AddressMapping.NewPortOccupancy) {
          num =
            ((AddressMapping.PortWidthNewAddr +
              (Math.imul(
                AddressMapping.PortOccupancy,
                (index - AddressMapping.NewPortOccupancy) | 0,
              ) |
                0)) >>
              16) &
            65535;
          num2 =
            (AddressMapping.PortWidthNewAddr +
              (Math.imul(
                AddressMapping.PortOccupancy,
                (index - AddressMapping.NewPortOccupancy) | 0,
              ) |
                0)) &
            65535;
        } else {
          num =
            ((AddressMapping.PortWidthAddr +
              (Math.imul(AddressMapping.PortOccupancy, index) | 0)) >>
              16) &
            65535;
          num2 =
            (AddressMapping.PortWidthAddr + (Math.imul(AddressMapping.PortOccupancy, index) | 0)) &
            65535;
        }
      }
    }
    const req = new Request($data, bBroadcast, 'SetPortWidth');
    req.destination = addr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #5446
  async ReadAllPortWidth(addr: number): Promise<Buffer> {
    const req = new Request(AddressMapping.Sender_AllDataSpaceOccupancy, 'ReadAllPortWidth');
    req.destination = addr;
    req.address = AddressMapping.Sender_AllDataAddr;
    return (await this.connection.send(req)).data;
  }
  // #5482
  async ReadPortHeight(addr: number, index: number): Promise<number> {
    let num: number;
    let num2: number;
    if (index >= AddressMapping.New32PortOccupancy) {
      num =
        ((AddressMapping.PortHeightNew32Addr +
          (Math.imul(
            AddressMapping.PortOccupancy,
            (index - AddressMapping.New32PortOccupancy) | 0,
          ) |
            0)) >>
          16) &
        65535;
      num2 =
        (AddressMapping.PortHeightNew32Addr +
          (Math.imul(
            AddressMapping.PortOccupancy,
            (index - AddressMapping.New32PortOccupancy) | 0,
          ) |
            0)) &
        65535;
    } else {
      if (index >= AddressMapping.New16PortOccupancy) {
        num =
          ((AddressMapping.PortHeightNew16Addr +
            (Math.imul(
              AddressMapping.PortOccupancy,
              (index - AddressMapping.New16PortOccupancy) | 0,
            ) |
              0)) >>
            16) &
          65535;
        num2 =
          (AddressMapping.PortHeightNew16Addr +
            (Math.imul(
              AddressMapping.PortOccupancy,
              (index - AddressMapping.New16PortOccupancy) | 0,
            ) |
              0)) &
          65535;
      } else {
        if (index >= AddressMapping.NewPortOccupancy) {
          num =
            ((AddressMapping.PortHeightNewAddr +
              (Math.imul(
                AddressMapping.PortOccupancy,
                (index - AddressMapping.NewPortOccupancy) | 0,
              ) |
                0)) >>
              16) &
            65535;
          num2 =
            (AddressMapping.PortHeightNewAddr +
              (Math.imul(
                AddressMapping.PortOccupancy,
                (index - AddressMapping.NewPortOccupancy) | 0,
              ) |
                0)) &
            65535;
        } else {
          num =
            ((AddressMapping.PortHeightAddr +
              (Math.imul(AddressMapping.PortOccupancy, index) | 0)) >>
              16) &
            65535;
          num2 =
            (AddressMapping.PortHeightAddr + (Math.imul(AddressMapping.PortOccupancy, index) | 0)) &
            65535;
        }
      }
    }
    const req = new Request(AddressMapping.PortHeightOccupancy, 'ReadPortHeight');
    req.destination = addr;
    req.address = num * 65536 + num2;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #5532
  async SetPortHeight(
    addr: number,
    bBroadcast: boolean,
    portHeight: number,
    index: number,
  ): Promise<void> {
    const $data = encodeUIntLE(portHeight, AddressMapping.PortHeightOccupancy);
    let num: number;
    let num2: number;
    if (index >= AddressMapping.New32PortOccupancy) {
      num =
        ((AddressMapping.PortHeightNew32Addr +
          (Math.imul(
            AddressMapping.PortOccupancy,
            (index - AddressMapping.New32PortOccupancy) | 0,
          ) |
            0)) >>
          16) &
        65535;
      num2 =
        (AddressMapping.PortHeightNew32Addr +
          (Math.imul(
            AddressMapping.PortOccupancy,
            (index - AddressMapping.New32PortOccupancy) | 0,
          ) |
            0)) &
        65535;
    } else {
      if (index >= AddressMapping.New16PortOccupancy) {
        num =
          ((AddressMapping.PortHeightNew16Addr +
            (Math.imul(
              AddressMapping.PortOccupancy,
              (index - AddressMapping.New16PortOccupancy) | 0,
            ) |
              0)) >>
            16) &
          65535;
        num2 =
          (AddressMapping.PortHeightNew16Addr +
            (Math.imul(
              AddressMapping.PortOccupancy,
              (index - AddressMapping.New16PortOccupancy) | 0,
            ) |
              0)) &
          65535;
      } else {
        if (index >= AddressMapping.NewPortOccupancy) {
          num =
            ((AddressMapping.PortHeightNewAddr +
              (Math.imul(
                AddressMapping.PortOccupancy,
                (index - AddressMapping.NewPortOccupancy) | 0,
              ) |
                0)) >>
              16) &
            65535;
          num2 =
            (AddressMapping.PortHeightNewAddr +
              (Math.imul(
                AddressMapping.PortOccupancy,
                (index - AddressMapping.NewPortOccupancy) | 0,
              ) |
                0)) &
            65535;
        } else {
          num =
            ((AddressMapping.PortHeightAddr +
              (Math.imul(AddressMapping.PortOccupancy, index) | 0)) >>
              16) &
            65535;
          num2 =
            (AddressMapping.PortHeightAddr + (Math.imul(AddressMapping.PortOccupancy, index) | 0)) &
            65535;
        }
      }
    }
    const req = new Request($data, bBroadcast, 'SetPortHeight');
    req.destination = addr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #5594
  async ReadAllPortHeight(addr: number): Promise<Buffer> {
    const req = new Request(AddressMapping.Sender_AllDataSpaceOccupancy, 'ReadAllPortHeight');
    req.destination = addr;
    req.address = AddressMapping.Sender_AllDataAddr;
    return (await this.connection.send(req)).data;
  }
  // #5630
  async ReadPortOffsetX(addr: number, index: number): Promise<number> {
    let num: number;
    let num2: number;
    if (index >= AddressMapping.New32PortOccupancy) {
      num =
        ((AddressMapping.PortOffsetXNew32Addr +
          (Math.imul(
            AddressMapping.PortOccupancy,
            (index - AddressMapping.New32PortOccupancy) | 0,
          ) |
            0)) >>
          16) &
        65535;
      num2 =
        (AddressMapping.PortOffsetXNew32Addr +
          (Math.imul(
            AddressMapping.PortOccupancy,
            (index - AddressMapping.New32PortOccupancy) | 0,
          ) |
            0)) &
        65535;
    } else {
      if (index >= AddressMapping.New16PortOccupancy) {
        num =
          ((AddressMapping.PortOffsetXNew16Addr +
            (Math.imul(
              AddressMapping.PortOccupancy,
              (index - AddressMapping.New16PortOccupancy) | 0,
            ) |
              0)) >>
            16) &
          65535;
        num2 =
          (AddressMapping.PortOffsetXNew16Addr +
            (Math.imul(
              AddressMapping.PortOccupancy,
              (index - AddressMapping.New16PortOccupancy) | 0,
            ) |
              0)) &
          65535;
      } else {
        if (index >= AddressMapping.NewPortOccupancy) {
          num =
            ((AddressMapping.PortOffsetXNewAddr +
              (Math.imul(
                AddressMapping.PortOccupancy,
                (index - AddressMapping.NewPortOccupancy) | 0,
              ) |
                0)) >>
              16) &
            65535;
          num2 =
            (AddressMapping.PortOffsetXNewAddr +
              (Math.imul(
                AddressMapping.PortOccupancy,
                (index - AddressMapping.NewPortOccupancy) | 0,
              ) |
                0)) &
            65535;
        } else {
          num =
            ((AddressMapping.PortOffsetXAddr +
              (Math.imul(AddressMapping.PortOccupancy, index) | 0)) >>
              16) &
            65535;
          num2 =
            (AddressMapping.PortOffsetXAddr +
              (Math.imul(AddressMapping.PortOccupancy, index) | 0)) &
            65535;
        }
      }
    }
    const req = new Request(AddressMapping.PortOffsetXOccupancy, 'ReadPortOffsetX');
    req.destination = addr;
    req.address = num * 65536 + num2;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #5680
  async SetPortOffsetX(
    addr: number,
    bBroadcast: boolean,
    portOffsetX: number,
    index: number,
  ): Promise<void> {
    const $data = encodeUIntLE(portOffsetX, AddressMapping.PortOffsetXOccupancy);
    let num: number;
    let num2: number;
    if (index >= AddressMapping.New32PortOccupancy) {
      num =
        ((AddressMapping.PortOffsetXNew32Addr +
          (Math.imul(
            AddressMapping.PortOccupancy,
            (index - AddressMapping.New32PortOccupancy) | 0,
          ) |
            0)) >>
          16) &
        65535;
      num2 =
        (AddressMapping.PortOffsetXNew32Addr +
          (Math.imul(
            AddressMapping.PortOccupancy,
            (index - AddressMapping.New32PortOccupancy) | 0,
          ) |
            0)) &
        65535;
    } else {
      if (index >= AddressMapping.New16PortOccupancy) {
        num =
          ((AddressMapping.PortOffsetXNew16Addr +
            (Math.imul(
              AddressMapping.PortOccupancy,
              (index - AddressMapping.New16PortOccupancy) | 0,
            ) |
              0)) >>
            16) &
          65535;
        num2 =
          (AddressMapping.PortOffsetXNew16Addr +
            (Math.imul(
              AddressMapping.PortOccupancy,
              (index - AddressMapping.New16PortOccupancy) | 0,
            ) |
              0)) &
          65535;
      } else {
        if (index >= AddressMapping.NewPortOccupancy) {
          num =
            ((AddressMapping.PortOffsetXNewAddr +
              (Math.imul(
                AddressMapping.PortOccupancy,
                (index - AddressMapping.NewPortOccupancy) | 0,
              ) |
                0)) >>
              16) &
            65535;
          num2 =
            (AddressMapping.PortOffsetXNewAddr +
              (Math.imul(
                AddressMapping.PortOccupancy,
                (index - AddressMapping.NewPortOccupancy) | 0,
              ) |
                0)) &
            65535;
        } else {
          num =
            ((AddressMapping.PortOffsetXAddr +
              (Math.imul(AddressMapping.PortOccupancy, index) | 0)) >>
              16) &
            65535;
          num2 =
            (AddressMapping.PortOffsetXAddr +
              (Math.imul(AddressMapping.PortOccupancy, index) | 0)) &
            65535;
        }
      }
    }
    const req = new Request($data, bBroadcast, 'SetPortOffsetX');
    req.destination = addr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #5742
  async ReadAllPortOffsetX(addr: number, index: number): Promise<Buffer> {
    const req = new Request(AddressMapping.Sender_AllDataSpaceOccupancy, 'ReadAllPortOffsetX');
    req.destination = addr;
    req.address =
      ((AddressMapping.Sender_AllDataAddr >>> 16) & 65535) * 65536 +
      ((AddressMapping.Sender_AllDataAddr + AddressMapping.PortOccupancy * index) & 65535);
    return (await this.connection.send(req)).data;
  }
  // #5778
  async ReadPortOffsetY(addr: number, index: number): Promise<number> {
    let num: number;
    let num2: number;
    if (index >= AddressMapping.New32PortOccupancy) {
      num =
        ((AddressMapping.PortOffsetYNew32Addr +
          (Math.imul(
            AddressMapping.PortOccupancy,
            (index - AddressMapping.New32PortOccupancy) | 0,
          ) |
            0)) >>
          16) &
        65535;
      num2 =
        (AddressMapping.PortOffsetYNew32Addr +
          (Math.imul(
            AddressMapping.PortOccupancy,
            (index - AddressMapping.New32PortOccupancy) | 0,
          ) |
            0)) &
        65535;
    } else {
      if (index >= AddressMapping.New16PortOccupancy) {
        num =
          ((AddressMapping.PortOffsetYNew16Addr +
            (Math.imul(
              AddressMapping.PortOccupancy,
              (index - AddressMapping.New16PortOccupancy) | 0,
            ) |
              0)) >>
            16) &
          65535;
        num2 =
          (AddressMapping.PortOffsetYNew16Addr +
            (Math.imul(
              AddressMapping.PortOccupancy,
              (index - AddressMapping.New16PortOccupancy) | 0,
            ) |
              0)) &
          65535;
      } else {
        if (index >= AddressMapping.NewPortOccupancy) {
          num =
            ((AddressMapping.PortOffsetYNewAddr +
              (Math.imul(
                AddressMapping.PortOccupancy,
                (index - AddressMapping.NewPortOccupancy) | 0,
              ) |
                0)) >>
              16) &
            65535;
          num2 =
            (AddressMapping.PortOffsetYNewAddr +
              (Math.imul(
                AddressMapping.PortOccupancy,
                (index - AddressMapping.NewPortOccupancy) | 0,
              ) |
                0)) &
            65535;
        } else {
          num =
            ((AddressMapping.PortOffsetYAddr +
              (Math.imul(AddressMapping.PortOccupancy, index) | 0)) >>
              16) &
            65535;
          num2 =
            (AddressMapping.PortOffsetYAddr +
              (Math.imul(AddressMapping.PortOccupancy, index) | 0)) &
            65535;
        }
      }
    }
    const req = new Request(AddressMapping.PortOffsetYOccupancy, 'ReadPortOffsetY');
    req.destination = addr;
    req.address = num * 65536 + num2;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #5828
  async SetPortOffsetY(
    addr: number,
    bBroadcast: boolean,
    portOffsetY: number,
    index: number,
  ): Promise<void> {
    const $data = encodeUIntLE(portOffsetY, AddressMapping.PortOffsetYOccupancy);
    let num: number;
    let num2: number;
    if (index >= AddressMapping.New32PortOccupancy) {
      num =
        ((AddressMapping.PortOffsetYNew32Addr +
          (Math.imul(
            AddressMapping.PortOccupancy,
            (index - AddressMapping.New32PortOccupancy) | 0,
          ) |
            0)) >>
          16) &
        65535;
      num2 =
        (AddressMapping.PortOffsetYNew32Addr +
          (Math.imul(
            AddressMapping.PortOccupancy,
            (index - AddressMapping.New32PortOccupancy) | 0,
          ) |
            0)) &
        65535;
    } else {
      if (index >= AddressMapping.New16PortOccupancy) {
        num =
          ((AddressMapping.PortOffsetYNew16Addr +
            (Math.imul(
              AddressMapping.PortOccupancy,
              (index - AddressMapping.New16PortOccupancy) | 0,
            ) |
              0)) >>
            16) &
          65535;
        num2 =
          (AddressMapping.PortOffsetYNew16Addr +
            (Math.imul(
              AddressMapping.PortOccupancy,
              (index - AddressMapping.New16PortOccupancy) | 0,
            ) |
              0)) &
          65535;
      } else {
        if (index >= AddressMapping.NewPortOccupancy) {
          num =
            ((AddressMapping.PortOffsetYNewAddr +
              (Math.imul(
                AddressMapping.PortOccupancy,
                (index - AddressMapping.NewPortOccupancy) | 0,
              ) |
                0)) >>
              16) &
            65535;
          num2 =
            (AddressMapping.PortOffsetYNewAddr +
              (Math.imul(
                AddressMapping.PortOccupancy,
                (index - AddressMapping.NewPortOccupancy) | 0,
              ) |
                0)) &
            65535;
        } else {
          num =
            ((AddressMapping.PortOffsetYAddr +
              (Math.imul(AddressMapping.PortOccupancy, index) | 0)) >>
              16) &
            65535;
          num2 =
            (AddressMapping.PortOffsetYAddr +
              (Math.imul(AddressMapping.PortOccupancy, index) | 0)) &
            65535;
        }
      }
    }
    const req = new Request($data, bBroadcast, 'SetPortOffsetY');
    req.destination = addr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #5890
  async ReadAllPortOffsetY(addr: number): Promise<Buffer> {
    const req = new Request(AddressMapping.Sender_AllDataSpaceOccupancy, 'ReadAllPortOffsetY');
    req.destination = addr;
    req.address = AddressMapping.Sender_AllDataAddr;
    return (await this.connection.send(req)).data;
  }
  // #5926
  async SetFreeSenderPorts(
    senderAddr: number,
    bBroadcast: boolean,
    datas: number[] | Buffer,
    portInde: number,
    freeIndex: number,
  ): Promise<void> {
    const req = new Request(datas, bBroadcast, 'SetFreeSenderPorts');
    req.destination = senderAddr;
    req.address = AddressMapping.SenderPortCardsAddr + portInde * 16384 + freeIndex * 16;
    await this.connection.send(req);
  }
  // #5935
  async SetSenderVideoEnclosingMode(
    senderindex: number,
    width: number,
    height: number,
  ): Promise<void> {
    const req = new Request(
      [width % 256, width >>> 8, height % 256, height >>> 8],
      false,
      'SetSenderVideoEnclosingMode',
    );
    req.destination = senderindex;
    req.address = AddressMapping.SenderVideoEnclosingAddr;
    await this.connection.send(req);
  }
  // #5950
  async ReadScaleEn(addr: number): Promise<number> {
    const req = new Request(AddressMapping.DVIScaleEnOccupancy, 'ReadScaleEn');
    req.destination = addr;
    req.address = AddressMapping.DVIScaleEnAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #5973
  async SetScaleEn(addr: number, bBroadcast: boolean, isEnableScale: boolean): Promise<void> {
    const req = new Request(isEnableScale ? [88] : [255], bBroadcast, 'SetScaleEn');
    req.destination = addr;
    req.address = AddressMapping.DVIScaleEnAddr;
    await this.connection.send(req);
  }
  // #5991
  async ReadColScalePara(addr: number): Promise<number> {
    const req = new Request(AddressMapping.ColScaleParAOccupancy, 'ReadColScalePara');
    req.destination = addr;
    req.address = AddressMapping.ColScaleParaAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #6011
  async SetColScalePara(addr: number, bBroadcast: boolean, colScalePar: number): Promise<void> {
    const $data = encodeUIntLE(colScalePar, AddressMapping.ColScaleParAOccupancy);
    const req = new Request($data, bBroadcast, 'SetColScalePara');
    req.destination = addr;
    req.address = AddressMapping.ColScaleParaAddr;
    await this.connection.send(req);
  }
  // #6021
  async ReadEndColScalePos(addr: number): Promise<number> {
    const req = new Request(AddressMapping.EndColScalePosOccupancy, 'ReadEndColScalePos');
    req.destination = addr;
    req.address = AddressMapping.EndColScalePosAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #6041
  async SetEndColScalePos(
    addr: number,
    bBroadcast: boolean,
    endColScalePos: number,
  ): Promise<void> {
    const $data = encodeUIntLE(endColScalePos, AddressMapping.ColScaleParAOccupancy);
    const req = new Request($data, bBroadcast, 'SetEndColScalePos');
    req.destination = addr;
    req.address = AddressMapping.EndColScalePosAddr;
    await this.connection.send(req);
  }
  // #6051
  async ReadRowScalePara(addr: number): Promise<number> {
    const req = new Request(AddressMapping.RowScaleParAOccupancy, 'ReadRowScalePara');
    req.destination = addr;
    req.address = AddressMapping.RowScaleParaAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #6071
  async SetRowScalePara(addr: number, bBroadcast: boolean, rowScalePar: number): Promise<void> {
    const $data = encodeUIntLE(rowScalePar, AddressMapping.ColScaleParAOccupancy);
    const req = new Request($data, bBroadcast, 'SetRowScalePara');
    req.destination = addr;
    req.address = AddressMapping.RowScaleParaAddr;
    await this.connection.send(req);
  }
  // #6081
  async ReadEndRowScalePos(addr: number): Promise<number> {
    const req = new Request(AddressMapping.EndRowScalePosOccupancy, 'ReadEndRowScalePos');
    req.destination = addr;
    req.address = AddressMapping.EndRowScalePosAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #6101
  async SetEndRowScalePos(
    addr: number,
    bBroadcast: boolean,
    endRowScalePos: number,
  ): Promise<void> {
    const $data = encodeUIntLE(endRowScalePos, AddressMapping.EndRowScalePosOccupancy);
    const req = new Request($data, bBroadcast, 'SetEndRowScalePos');
    req.destination = addr;
    req.address = AddressMapping.EndRowScalePosAddr;
    await this.connection.send(req);
  }
  // #6111
  async ReadAllScaleInfo(addr: number): Promise<Buffer> {
    const req = new Request(AddressMapping.AllScaleInfoOccupancy, 'ReadAllScaleInfo');
    req.destination = addr;
    req.address = AddressMapping.AllScaleInfoAddr;
    return (await this.connection.send(req)).data;
  }
  // #6149
  async SetAllScaleInfo(
    addr: number,
    bBroadcast: boolean,
    isEnableScale: boolean,
    colScalePar: number,
    endColScalePos: number,
    rowScalePar: number,
    endRowScalePos: number,
  ): Promise<void> {
    let array: Buffer | null = Buffer.alloc(AddressMapping.AllScaleInfoOccupancy);
    if (isEnableScale) {
      array.writeUInt8(88 & 255, 0);
    } else {
      array.writeUInt8(255 & 255, 0);
    }
    let bytes: Buffer | null;
    bytes = setterPayload.patchInteger(AddressMapping.ColScaleParAOccupancy, colScalePar);
    let destinationIndex: number =
      ((AddressMapping.ColScaleParaAddr - AddressMapping.AllScaleInfoAddr) >>> 0) | 0;
    setterPayload.copy(bytes, 0, array, destinationIndex, AddressMapping.ColScaleParAOccupancy);
    bytes = setterPayload.patchInteger(AddressMapping.EndColScalePosOccupancy, endColScalePos);
    destinationIndex =
      ((AddressMapping.EndColScalePosAddr - AddressMapping.AllScaleInfoAddr) >>> 0) | 0;
    setterPayload.copy(bytes, 0, array, destinationIndex, AddressMapping.EndColScalePosOccupancy);
    bytes = setterPayload.patchInteger(AddressMapping.RowScaleParAOccupancy, rowScalePar);
    destinationIndex =
      ((AddressMapping.RowScaleParaAddr - AddressMapping.AllScaleInfoAddr) >>> 0) | 0;
    setterPayload.copy(bytes, 0, array, destinationIndex, AddressMapping.RowScaleParAOccupancy);
    bytes = setterPayload.patchInteger(AddressMapping.EndRowScalePosOccupancy, endRowScalePos);
    destinationIndex =
      ((AddressMapping.EndRowScalePosAddr - AddressMapping.AllScaleInfoAddr) >>> 0) | 0;
    setterPayload.copy(bytes, 0, array, destinationIndex, AddressMapping.EndRowScalePosOccupancy);
    let num: number = (AddressMapping.AllScaleInfoAddr >>> 16) & 65535;
    let num2: number = AddressMapping.AllScaleInfoAddr & 65535;
    if (array.length !== AddressMapping.AllScaleInfoOccupancy)
      throw new RangeError('Invalid payload length');
    const req = new Request(array, bBroadcast, 'SetAllScaleInfo');
    req.destination = addr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #6180
  async WriteDviOf4KInfo(
    addr: number,
    bBroadcast: boolean,
    dviInfoBytes: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(dviInfoBytes, bBroadcast, 'WriteDviOf4KInfo');
    req.destination = addr;
    req.address = AddressMapping.DVIOf4KInfoAddr;
    await this.connection.send(req);
  }
  // #6189
  async ReadDviOf4KInfo(addr: number): Promise<Buffer> {
    const req = new Request(AddressMapping.DVIOf4KInfoOccupancy, 'ReadDviOf4KInfo');
    req.destination = addr;
    req.address = AddressMapping.DVIOf4KInfoAddr;
    return (await this.connection.send(req)).data;
  }
  // #6275
  async WriteDviOf1600Info(
    addr: number,
    bBroadcast: boolean,
    dviInfoBytes: number[] | Buffer,
    dviInfo: MCTRL1600DVIEnumEnum,
  ): Promise<void> {
    if (dviInfoBytes.length !== AddressMapping.DVIOf1600InfoOccupancy)
      throw new TypeError(`Invalid buffer size: ${dviInfoBytes.length}`);
    let dVIOf1600InfoAddr: number;
    dVIOf1600InfoAddr = (() => {
      switch (dviInfo) {
        case MCTRL1600DVIEnumEnum.DVI1:
          return AddressMapping.DVIOf1600InfoAddr;
        case MCTRL1600DVIEnumEnum.DVI2:
          return AddressMapping.DVIOf1600InfoAddr + 10;
        case MCTRL1600DVIEnumEnum.DVI3:
          return AddressMapping.DVIOf1600InfoAddr + 20;
        case MCTRL1600DVIEnumEnum.DVI4:
          return AddressMapping.DVIOf1600InfoAddr + 30;
        default:
          return AddressMapping.DVIOf1600InfoAddr;
      }
    })();
    let num: number = (dVIOf1600InfoAddr >>> 16) & 65535;
    let num2: number = dVIOf1600InfoAddr & 65535;
    const req = new Request(dviInfoBytes, bBroadcast, 'WriteDviOf1600Info');
    req.destination = addr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #6293
  async SetPortOfDVI(
    addr: number,
    bBroadcast: boolean,
    dviIndex: number,
    portIndex: number,
  ): Promise<void> {
    let num: number;
    let num2: number;
    if (portIndex >= AddressMapping.New32PortOccupancy) {
      num =
        ((AddressMapping.DVIOfPortInfoNext32Addr +
          (Math.imul(
            AddressMapping.DVIOfPortInfoNext32Occupancy,
            (portIndex - AddressMapping.New32PortOccupancy) | 0,
          ) |
            0)) >>
          16) &
        65535;
      num2 =
        (AddressMapping.DVIOfPortInfoNext32Addr +
          (Math.imul(
            AddressMapping.DVIOfPortInfoNext32Occupancy,
            (portIndex - AddressMapping.New32PortOccupancy) | 0,
          ) |
            0)) &
        65535;
    } else {
      num = ((AddressMapping.DVIOfPortInfoAddr + portIndex) >> 16) & 65535;
      num2 = (AddressMapping.DVIOfPortInfoAddr + portIndex) & 65535;
    }
    const req = new Request([dviIndex], bBroadcast, 'SetPortOfDVI');
    req.destination = addr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #6313
  async WriteDviOf1600OffestInfo(
    addr: number,
    bBroadcast: boolean,
    dviX: number,
    dviY: number,
    dviInfo: number,
  ): Promise<void> {
    let dVIOfOffsetInfoAddr: number;
    dVIOfOffsetInfoAddr = (() => {
      switch (dviInfo) {
        case MCTRL1600DVIEnumEnum.DVI2:
          return AddressMapping.DVIOfOffsetInfoAddr;
        case MCTRL1600DVIEnumEnum.DVI3:
          return AddressMapping.DVIOfOffsetInfoAddr + 4;
        case MCTRL1600DVIEnumEnum.DVI4:
          return AddressMapping.DVIOfOffsetInfoAddr + 8;
        case 4:
          return AddressMapping.DVIOfOffsetInfoAddr + 12;
        default:
          return AddressMapping.DVIOfOffsetInfoAddr;
      }
    })();
    let num: number = (dVIOfOffsetInfoAddr >>> 16) & 65535;
    let num2: number = dVIOfOffsetInfoAddr & 65535;
    const req = new Request(
      [dviX, dviX >>> 8, dviY, dviY >>> 8],
      bBroadcast,
      'WriteDviOf1600OffestInfo',
    );
    req.destination = addr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #6338
  async ReadDviOf1600OffestInfo(addr: number): Promise<Buffer> {
    const req = new Request(16, 'ReadDviOf1600OffestInfo');
    req.destination = addr;
    req.address = AddressMapping.DVIOfOffsetInfoAddr;
    return (await this.connection.send(req)).data;
  }
  // #6348
  async WriteDVIWHOf1600Info(
    addr: number,
    bBroadcast: boolean,
    offSetof3DMode1: number,
    offSetof3DMode2: number,
    dviInfo: number,
  ): Promise<void> {
    let dVIRightStartInfoAddr: number;
    dVIRightStartInfoAddr = (() => {
      switch (dviInfo) {
        case MCTRL1600DVIEnumEnum.DVI2:
          return AddressMapping.DVIRightStartInfoAddr;
        case MCTRL1600DVIEnumEnum.DVI3:
          return AddressMapping.DVIRightStartInfoAddr + 2;
        case MCTRL1600DVIEnumEnum.DVI4:
          return AddressMapping.DVIRightStartInfoAddr + 4;
        case 4:
          return AddressMapping.DVIRightStartInfoAddr + 6;
        default:
          return AddressMapping.DVIRightStartInfoAddr;
      }
    })();
    let num: number = (dVIRightStartInfoAddr >>> 16) & 65535;
    let num2: number = dVIRightStartInfoAddr & 65535;
    const req = new Request([offSetof3DMode1, offSetof3DMode2], bBroadcast, 'WriteDVIWHOf1600Info');
    req.destination = addr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #6371
  async SetBackUpOrRestoreCmd(addr: number, bBroadcast: boolean, writeData: number): Promise<void> {
    const req = new Request([writeData], bBroadcast, 'SetBackUpOrRestoreCmd');
    req.destination = addr;
    req.address = AddressMapping.SetBackUpOrRestoreAddr;
    await this.connection.send(req);
  }
  // #6381
  async ReadBackUpFinishFlag(addr: number): Promise<number> {
    const req = new Request(AddressMapping.BackUpFinishFlagAddrOccupancy, 'ReadBackUpFinishFlag');
    req.destination = addr;
    req.address = AddressMapping.BackUpFinishFlagAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #6401
  async ReadBackUpFileHeader(addr: number): Promise<Buffer> {
    const req = new Request(AddressMapping.BackUpFileHeaderAddrOccupancy, 'ReadBackUpFileHeader');
    req.destination = addr;
    req.address = AddressMapping.BackUpFileHeaderAddr;
    return (await this.connection.send(req)).data;
  }
  // #6410
  async WriteBackUpFileHeader(
    addr: number,
    bBroadcast: boolean,
    writeData: number[] | Buffer,
  ): Promise<void> {
    if (writeData.length !== AddressMapping.BackUpFileHeaderAddrOccupancy)
      throw new TypeError(`Invalid buffer size: ${writeData.length}`);
    const req = new Request(writeData, bBroadcast, 'WriteBackUpFileHeader');
    req.destination = addr;
    req.address = AddressMapping.BackUpFileHeaderAddr;
    await this.connection.send(req);
  }
  // #6419
  async SetRestoreFinishFlag(addr: number, bBroadcast: boolean, writeData: number): Promise<void> {
    const req = new Request([writeData], bBroadcast, 'SetRestoreFinishFlag');
    req.destination = addr;
    req.address = AddressMapping.RestoreFinishFlagAddr;
    await this.connection.send(req);
  }
  // #6429
  async ReadRestoreFinishFlag(addr: number, length: number): Promise<Buffer> {
    const req = new Request(length, 'ReadRestoreFinishFlag');
    req.destination = addr;
    req.address = AddressMapping.RestoreFinishFlagAddr;
    return (await this.connection.send(req)).data;
  }
  // #6449
  async ReadHWRestoreFinishFlag(addr: number, length: number): Promise<Buffer> {
    const req = new Request(length, 'ReadHWRestoreFinishFlag');
    req.destination = addr;
    req.address = AddressMapping.HWRestoreFinishFlagAddr;
    return (await this.connection.send(req)).data;
  }
  // #6469
  async ReadBackUpParamFromSender(addr: number, length: number): Promise<Buffer> {
    const req = new Request(length, 'ReadBackUpParamFromSender');
    req.destination = addr;
    req.address = AddressMapping.BackUpFileAddr;
    return (await this.connection.send(req)).data;
  }
  // #6478
  async RestoreSenderConfig(
    addr: number,
    bBroadcast: boolean,
    writeData: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(writeData, bBroadcast, 'RestoreSenderConfig');
    req.destination = addr;
    req.address = AddressMapping.BackUpFileAddr;
    await this.connection.send(req);
  }
  // #6487
  async ReadEthernetPortScannerX(
    addr: number,
    portIndex: number,
    scannerIndex: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.EthernetPortScannerXOccupancy,
      'ReadEthernetPortScannerX',
    );
    req.destination = addr;
    req.address =
      AddressMapping.EthernetPortOccupancy * portIndex +
      AddressMapping.EthernetPortScannerXAddr +
      (AddressMapping.EthernetPortScannerXOccupancy +
        AddressMapping.EthernetPortScannerYOccupancy) *
        scannerIndex +
      AddressMapping.EthernetPortScannerXOccupancy;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #6511
  async SetEthernetPortScannerX(
    addr: number,
    bBroadcast: boolean,
    ethernetPortScannerX: number,
    portIndex: number,
    scannerIndex: number,
  ): Promise<void> {
    const $data = encodeUIntLE(ethernetPortScannerX, AddressMapping.EthernetPortScannerXOccupancy);
    const req = new Request($data, bBroadcast, 'SetEthernetPortScannerX');
    req.destination = addr;
    req.address =
      AddressMapping.EthernetPortOccupancy * portIndex +
      AddressMapping.EthernetPortScannerXAddr +
      (AddressMapping.EthernetPortScannerXOccupancy +
        AddressMapping.EthernetPortScannerYOccupancy) *
        scannerIndex +
      AddressMapping.EthernetPortScannerXOccupancy;
    await this.connection.send(req);
  }
  // #6521
  async ReadEthernetPortScannerY(
    addr: number,
    portIndex: number,
    scannerIndex: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.EthernetPortScannerYOccupancy,
      'ReadEthernetPortScannerY',
    );
    req.destination = addr;
    req.address =
      AddressMapping.EthernetPortOccupancy * portIndex +
      AddressMapping.EthernetPortScannerYAddr +
      AddressMapping.EthernetPortScannerYOccupancy +
      (AddressMapping.EthernetPortScannerXOccupancy +
        AddressMapping.EthernetPortScannerYOccupancy) *
        scannerIndex;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #6545
  async SetEthernetPortScannerY(
    addr: number,
    bBroadcast: boolean,
    ethernetPortScannerY: number,
    portIndex: number,
    scannerIndex: number,
  ): Promise<void> {
    const $data = encodeUIntLE(ethernetPortScannerY, AddressMapping.EthernetPortScannerYOccupancy);
    const req = new Request($data, bBroadcast, 'SetEthernetPortScannerY');
    req.destination = addr;
    req.address =
      AddressMapping.EthernetPortOccupancy * portIndex +
      AddressMapping.EthernetPortScannerYAddr +
      AddressMapping.EthernetPortScannerYOccupancy +
      (AddressMapping.EthernetPortScannerXOccupancy +
        AddressMapping.EthernetPortScannerYOccupancy) *
        scannerIndex;
    await this.connection.send(req);
  }
  // #6555
  async ReadEthernetPortScannerXY(
    addr: number,
    portIndex: number,
    scannerIndex: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.EthernetPortScannerXOccupancy + AddressMapping.EthernetPortScannerYOccupancy,
      'ReadEthernetPortScannerXY',
    );
    req.destination = addr;
    req.address =
      AddressMapping.EthernetPortOccupancy * portIndex +
      AddressMapping.EthernetPortScannerXAddr +
      (AddressMapping.EthernetPortScannerXOccupancy +
        AddressMapping.EthernetPortScannerYOccupancy) *
        scannerIndex;
    return (await this.connection.send(req)).data;
  }
  // #6582
  async SetEthernetPortScannerXY(
    addr: number,
    bBroadcast: boolean,
    ethernetPortScannerX: number,
    ethernetPortScannerY: number,
    portIndex: number,
    scannerIndex: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      (ethernetPortScannerX << 16) + ethernetPortScannerY,
      AddressMapping.EthernetPortScannerXOccupancy + AddressMapping.EthernetPortScannerYOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetEthernetPortScannerXY');
    req.destination = addr;
    req.address =
      AddressMapping.EthernetPortOccupancy * portIndex +
      AddressMapping.EthernetPortScannerXAddr +
      (AddressMapping.EthernetPortScannerXOccupancy +
        AddressMapping.EthernetPortScannerYOccupancy) *
        scannerIndex;
    await this.connection.send(req);
  }
  // #6629
  async ReadNumberOfCardOrScanBoardInPort(
    addr: number,
    portIndex: number,
    cardType: CardTypeEnum,
  ): Promise<number> {
    let num: number;
    let num2: number;
    if (portIndex < AddressMapping.New16PortOccupancy) {
      num =
        (((AddressMapping.NumberOfCardOrBoardInPortAddr +
          (Math.imul(portIndex, AddressMapping.NumOfCardAndBoardInPortOccupancy) | 0) +
          (Math.imul(cardType | 0, AddressMapping.NumberOfCardOrBoardInPortOccupancy) | 0)) |
          0) >>
          16) &
        65535;
      num2 =
        ((AddressMapping.NumberOfCardOrBoardInPortAddr +
          (Math.imul(portIndex, AddressMapping.NumOfCardAndBoardInPortOccupancy) | 0) +
          (Math.imul(cardType | 0, AddressMapping.NumberOfCardOrBoardInPortOccupancy) | 0)) |
          0) &
        65535;
    } else {
      portIndex = (portIndex - 8) | 0;
      num =
        (((AddressMapping.NumberOfCardOrBoardInPort16Addr +
          (Math.imul(portIndex, AddressMapping.NumOfCardAndBoardInPortOccupancy) | 0) +
          (Math.imul(cardType | 0, AddressMapping.NumberOfCardOrBoardInPortOccupancy) | 0)) |
          0) >>
          16) &
        65535;
      num2 =
        ((AddressMapping.NumberOfCardOrBoardInPort16Addr +
          (Math.imul(portIndex, AddressMapping.NumOfCardAndBoardInPortOccupancy) | 0) +
          (Math.imul(cardType | 0, AddressMapping.NumberOfCardOrBoardInPortOccupancy) | 0)) |
          0) &
        65535;
    }
    const req = new Request(
      AddressMapping.NumberOfCardOrBoardInPortOccupancy,
      'ReadNumberOfCardOrScanBoardInPort',
    );
    req.destination = addr;
    req.address = num * 65536 + num2;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #6674
  async SetNumberOfCardOrScanBoardInPort(
    addr: number,
    bBroadcast: boolean,
    number: number,
    portIndex: number,
    cardType: CardTypeEnum,
  ): Promise<void> {
    const $data = encodeUIntLE(number, AddressMapping.NumberOfCardOrBoardInPortOccupancy);
    let num: number;
    let num2: number;
    if (portIndex < AddressMapping.New16PortOccupancy) {
      num =
        (((AddressMapping.NumberOfCardOrBoardInPortAddr +
          (Math.imul(portIndex, AddressMapping.NumOfCardAndBoardInPortOccupancy) | 0) +
          (Math.imul(cardType | 0, AddressMapping.NumberOfCardOrBoardInPortOccupancy) | 0)) |
          0) >>
          16) &
        65535;
      num2 =
        ((AddressMapping.NumberOfCardOrBoardInPortAddr +
          (Math.imul(portIndex, AddressMapping.NumOfCardAndBoardInPortOccupancy) | 0) +
          (Math.imul(cardType | 0, AddressMapping.NumberOfCardOrBoardInPortOccupancy) | 0)) |
          0) &
        65535;
    } else {
      portIndex = (portIndex - 8) | 0;
      num =
        (((AddressMapping.NumberOfCardOrBoardInPort16Addr +
          (Math.imul(portIndex, AddressMapping.NumOfCardAndBoardInPortOccupancy) | 0) +
          (Math.imul(cardType | 0, AddressMapping.NumberOfCardOrBoardInPortOccupancy) | 0)) |
          0) >>
          16) &
        65535;
      num2 =
        ((AddressMapping.NumberOfCardOrBoardInPort16Addr +
          (Math.imul(portIndex, AddressMapping.NumOfCardAndBoardInPortOccupancy) | 0) +
          (Math.imul(cardType | 0, AddressMapping.NumberOfCardOrBoardInPortOccupancy) | 0)) |
          0) &
        65535;
    }
    const req = new Request($data, bBroadcast, 'SetNumberOfCardOrScanBoardInPort');
    req.destination = addr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #6695
  async SetFreeVirtualNetworkPort(
    addr: number,
    bBroadcast: boolean,
    number: number,
    portIndex: number,
  ): Promise<void> {
    const $data = encodeUIntLE(number, AddressMapping.NumberOfCardOrBoardInPortOccupancy);
    const req = new Request($data, bBroadcast, 'SetFreeVirtualNetworkPort');
    req.destination = addr;
    req.address = AddressMapping.FreeVirtualNetPortAddr + portIndex * 2;
    await this.connection.send(req);
  }
  // #6705
  async ReadVirtualEnable(addr: number): Promise<number> {
    const req = new Request(AddressMapping.VirtualEnableOccupancy, 'ReadVirtualEnable');
    req.destination = addr;
    req.address = AddressMapping.VirtualEnableAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #6732
  async SetVirtualEnable(
    addr: number,
    bBroadcast: boolean,
    virtualEnable: VirtualModeTypeEnum,
  ): Promise<void> {
    const $data = encodeUIntLE(virtualEnable, AddressMapping.VirtualEnableOccupancy);
    const req = new Request($data, bBroadcast, 'SetVirtualEnable');
    req.destination = addr;
    req.address = AddressMapping.VirtualEnableAddr;
    await this.connection.send(req);
  }
  // #6742
  async ReadDisplayMode(addr: number): Promise<number> {
    const req = new Request(AddressMapping.DisplayModeOccupancy, 'ReadDisplayMode');
    req.destination = addr;
    req.address = AddressMapping.DisplayModeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #6762
  async ReadHDEnable(addr: number): Promise<number> {
    const req = new Request(AddressMapping.HDEnableOccupancy, 'ReadHDEnable');
    req.destination = addr;
    req.address = AddressMapping.HDEnableAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #6791
  async SetHDEnable(addr: number, bBroadcast: boolean, hdEnable: HDEnableModeEnum): Promise<void> {
    const $data = encodeUIntLE(hdEnable, AddressMapping.HDEnableOccupancy);
    const req = new Request($data, bBroadcast, 'SetHDEnable');
    req.destination = addr;
    req.address = AddressMapping.HDEnableAddr;
    await this.connection.send(req);
  }
  // #6801
  async SetHDEnableEx(addr: number, bBroadcast: boolean, hdEnable: number): Promise<void> {
    const req = new Request([hdEnable], bBroadcast, 'SetHDEnableEx');
    req.destination = addr;
    req.address = AddressMapping.HDEnableAddr;
    await this.connection.send(req);
  }
  // #6811
  async ReadLoadMode(addr: number): Promise<number> {
    const req = new Request(AddressMapping.LoadModeOccupancy, 'ReadLoadMode');
    req.destination = addr;
    req.address = AddressMapping.LoadModeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #6820
  async ReadSenderZoomEnable(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.Sender_VideoScalingModeOccupancy,
      'ReadSenderZoomEnable',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_VideoScalingModeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #6829
  async ReadSenderZoomValue(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.Sender_Sender_CustomZoomValueOccupancy,
      'ReadSenderZoomValue',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_CustomZoomValueAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #6858
  async SetLoadMode(
    addr: number,
    bBroadcast: boolean,
    loadMode: SourceSelectLoadModeEnum,
  ): Promise<void> {
    const $data = encodeUIntLE(loadMode, AddressMapping.LoadModeOccupancy);
    const req = new Request($data, bBroadcast, 'SetLoadMode');
    req.destination = addr;
    req.address = AddressMapping.LoadModeAddr;
    await this.connection.send(req);
  }
  // #6868
  async ReadMirrorMode(addr: number, isPreposition: boolean): Promise<number> {
    let num: number;
    let num2: number;
    if (isPreposition) {
      num = (AddressMapping.MirrorModeFirAddr >>> 16) & 65535;
      num2 = AddressMapping.MirrorModeFirAddr & 65535;
    } else {
      num = (AddressMapping.MirrorModeSecAddr >>> 16) & 65535;
      num2 = AddressMapping.MirrorModeSecAddr & 65535;
    }
    const req = new Request(AddressMapping.MirrorModeOccupancy, 'ReadMirrorMode');
    req.destination = addr;
    req.address = num * 65536 + num2;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #6898
  async SetMirrorMode(
    addr: number,
    bBroadcast: boolean,
    mirrorModeData: number,
    isPreposition: boolean,
  ): Promise<void> {
    let num: number;
    let num2: number;
    if (isPreposition) {
      num = (AddressMapping.MirrorModeFirAddr >>> 16) & 65535;
      num2 = AddressMapping.MirrorModeFirAddr & 65535;
    } else {
      num = (AddressMapping.MirrorModeSecAddr >>> 16) & 65535;
      num2 = AddressMapping.MirrorModeSecAddr & 65535;
    }
    const req = new Request([mirrorModeData], bBroadcast, 'SetMirrorMode');
    req.destination = addr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #6918
  async ReadLowDelayMode(addr: number): Promise<number> {
    const req = new Request(AddressMapping.LowDelayOccupancy, 'ReadLowDelayMode');
    req.destination = addr;
    req.address = AddressMapping.LowDelayAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #6947
  async SetLowDelayMode(
    addr: number,
    bBroadcast: boolean,
    lowDelayMode: LowDelayModeEnum,
  ): Promise<void> {
    const $data = encodeUIntLE(lowDelayMode, AddressMapping.LoadModeOccupancy);
    const req = new Request($data, bBroadcast, 'SetLowDelayMode');
    req.destination = addr;
    req.address = AddressMapping.LowDelayAddr;
    await this.connection.send(req);
  }
  // #6957
  async ReadCabinetRotation(addr: number): Promise<number> {
    const req = new Request(AddressMapping.CabinetRotationOccupancy, 'ReadCabinetRotation');
    req.destination = addr;
    req.address = AddressMapping.CabinetRotationAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #6977
  async SetAutoScreen(addr: number, bBroadcast: boolean, data: number[] | Buffer): Promise<void> {
    if (data.length !== AddressMapping.AutoScreenSettingOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'SetAutoScreen');
    req.destination = addr;
    req.address = AddressMapping.AutoScreenSettingAddr;
    await this.connection.send(req);
  }
  // #6986
  async ReadSender_McuProgramLength(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.Sender_McuProgramLengthOccupancy,
      'ReadSender_McuProgramLength',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_McuProgramLengthAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #7006
  async SetSender_McuProgramLength(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    sender_McuProgramLength: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      sender_McuProgramLength,
      AddressMapping.Sender_McuProgramLengthOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetSender_McuProgramLength');
    req.destination = addr;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Sender_McuProgramLengthAddr;
    await this.connection.send(req);
  }
  // #7016
  async ReadSender_McuProgramEdition(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.Sender_McuProgramEditionOccupancy,
      'ReadSender_McuProgramEdition',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_McuProgramEditionAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #7036
  async SetSender_McuProgramEdition(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    sender_McuProgramEdition: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      sender_McuProgramEdition,
      AddressMapping.Sender_McuProgramEditionOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetSender_McuProgramEdition');
    req.destination = addr;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Sender_McuProgramEditionAddr;
    await this.connection.send(req);
  }
  // #7046
  async ReadSender_McuProgramRemarks(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Sender_McuProgramRemarksOccupancy,
      'ReadSender_McuProgramRemarks',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_McuProgramRemarksAddr;
    return (await this.connection.send(req)).data;
  }
  // #7068
  async SetSender_McuProgramRemarks(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    sender_McuProgramRemarks: number[] | Buffer,
  ): Promise<void> {
    if (sender_McuProgramRemarks.length !== AddressMapping.Sender_McuProgramRemarksOccupancy)
      throw new TypeError(`Invalid buffer size: ${sender_McuProgramRemarks.length}`);
    const req = new Request(sender_McuProgramRemarks, bBroadcast, 'SetSender_McuProgramRemarks');
    req.destination = addr;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Sender_McuProgramRemarksAddr;
    await this.connection.send(req);
  }
  // #7106
  async ReadSender_McuProgramInfo(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Sender_McuProgramInfoOccupancy,
      'ReadSender_McuProgramInfo',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_McuProgramInfoAddr;
    return (await this.connection.send(req)).data;
  }
  // #7128
  async SetSender_McuProgramInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    sender_McuProgramRemarks: number[] | Buffer,
  ): Promise<void> {
    if (sender_McuProgramRemarks.length !== AddressMapping.Sender_McuProgramInfoOccupancy)
      throw new TypeError(`Invalid buffer size: ${sender_McuProgramRemarks.length}`);
    const req = new Request(sender_McuProgramRemarks, bBroadcast, 'SetSender_McuProgramInfo');
    req.destination = addr;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Sender_McuProgramInfoAddr;
    await this.connection.send(req);
  }
  // #7137
  async SetSender_Reset(): Promise<void> {
    const req = new Request(Buffer.alloc(1), true, 'SetSender_Reset');
    req.destination = 255;
    req.port = 255;
    req.rcvIndex = 65535;
    req.address = AddressMapping.Sender_McuResetAddr;
    await this.connection.send(req);
  }
  // #7147
  async SetSender_Reset_1(addr: number, bBroadcast: boolean): Promise<void> {
    const req = new Request(Buffer.alloc(1), bBroadcast, 'SetSender_Reset_1');
    req.destination = addr;
    req.port = 255;
    req.rcvIndex = 65535;
    req.address = AddressMapping.Sender_McuResetAddr;
    await this.connection.send(req);
  }
  // #7157
  async SetSender_EncryptHandShake(addr: number, bBroadcast: boolean): Promise<void> {
    const req = new Request(
      [239, 254, 1, 128, 200, 58, 255, 71],
      bBroadcast,
      'SetSender_EncryptHandShake',
    );
    req.destination = addr;
    req.port = 255;
    req.rcvIndex = 255;
    req.address = AddressMapping.Sender_McuEncryptHandShakeAddr;
    await this.connection.send(req);
  }
  // #7166
  async SetSender_McuUpdateProgrammFinish(
    addr: number,
    bBroadcast: boolean,
    updateFinishData: number,
  ): Promise<void> {
    const req = new Request([updateFinishData], bBroadcast, 'SetSender_McuUpdateProgrammFinish');
    req.destination = addr;
    req.port = 255;
    req.rcvIndex = 255;
    req.address = AddressMapping.Sender_McuUpdateProgrammFinishAddr;
    await this.connection.send(req);
  }
  // #7176
  async ReadSender_FPGAProgramLength(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.Sender_FPGAProgramLengthOccupancy,
      'ReadSender_FPGAProgramLength',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_FPGAProgramLengthAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #7196
  async SetSender_FPGAProgramLength(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    sender_FPGAProgramLength: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      sender_FPGAProgramLength,
      AddressMapping.Sender_FPGAProgramLengthOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetSender_FPGAProgramLength');
    req.destination = addr;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Sender_FPGAProgramLengthAddr;
    await this.connection.send(req);
  }
  // #7206
  async ReadSender_FPGAProgramEdition(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.Sender_FPGAProgramEditionOccupancy,
      'ReadSender_FPGAProgramEdition',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_FPGAProgramEditionAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #7226
  async SetSender_FPGAProgramEdition(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    sender_FPGAProgramEdition: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      sender_FPGAProgramEdition,
      AddressMapping.Scanner_FPGAProgramEditionOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetSender_FPGAProgramEdition');
    req.destination = addr;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Sender_FPGAProgramEditionAddr;
    await this.connection.send(req);
  }
  // #7236
  async ReadSender_FPGAProgramRemarks(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Sender_FPGAProgramRemarksOccupancy,
      'ReadSender_FPGAProgramRemarks',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_FPGAProgramRemarksAddr;
    return (await this.connection.send(req)).data;
  }
  // #7258
  async SetSender_FPGAProgramRemarks(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    sender_FPGAProgramRemarks: number[] | Buffer,
  ): Promise<void> {
    if (sender_FPGAProgramRemarks.length !== AddressMapping.Sender_FPGAProgramRemarksOccupancy)
      throw new TypeError(`Invalid buffer size: ${sender_FPGAProgramRemarks.length}`);
    const req = new Request(sender_FPGAProgramRemarks, bBroadcast, 'SetSender_FPGAProgramRemarks');
    req.destination = addr;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Sender_FPGAProgramRemarksAddr;
    await this.connection.send(req);
  }
  // #7296
  async ReadSender_FPGAProgramInfo(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Sender_FPGAProgramInfoOccupancy,
      'ReadSender_FPGAProgramInfo',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_FPGAProgramInfoAddr;
    return (await this.connection.send(req)).data;
  }
  // #7318
  async SetSender_FPGAProgramInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    sender_FPGAProgramRemarks: number[] | Buffer,
  ): Promise<void> {
    if (sender_FPGAProgramRemarks.length !== AddressMapping.Sender_FPGAProgramInfoOccupancy)
      throw new TypeError(`Invalid buffer size: ${sender_FPGAProgramRemarks.length}`);
    const req = new Request(sender_FPGAProgramRemarks, bBroadcast, 'SetSender_FPGAProgramInfo');
    req.destination = addr;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Sender_FPGAProgramInfoAddr;
    await this.connection.send(req);
  }
  // #7327
  async ReadSender_SoftwareSpace(
    addr: number,
    dataLength: number,
    addrOffset: number,
  ): Promise<Buffer> {
    const req = new Request(dataLength, 'ReadSender_SoftwareSpace');
    req.destination = addr;
    req.address = AddressMapping.Sender_SoftwareSpaceAddr + addrOffset;
    return (await this.connection.send(req)).data;
  }
  // #7353
  async SetSender_SoftwareSpace(
    addr: number,
    bBroadcast: boolean,
    sender_SoftwareSpace: number[] | Buffer,
    dataLength: number,
    addrOffset: number,
  ): Promise<void> {
    if (sender_SoftwareSpace.length !== dataLength)
      throw new TypeError(`Invalid buffer size: ${sender_SoftwareSpace.length}`);
    const req = new Request(sender_SoftwareSpace, bBroadcast, 'SetSender_SoftwareSpace');
    req.destination = addr;
    req.address = AddressMapping.Sender_SoftwareSpaceAddr + addrOffset;
    await this.connection.send(req);
  }
  // #7392
  async ReadSender_EDIDSpace(addr: number): Promise<Buffer> {
    const req = new Request(AddressMapping.Sender_EDIDSpaceOccupancy, 'ReadSender_EDIDSpace');
    req.destination = addr;
    req.address = AddressMapping.Sender_EDIDSpaceAddr;
    return (await this.connection.send(req)).data;
  }
  // #7401
  async SetSender_C_ABL_ADDR(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBroadcast, 'SetSender_C_ABL_ADDR');
    req.destination = addr;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.C_ABL_ADDR;
    await this.connection.send(req);
  }
  // #7421
  async SetSender_EDIDSpace(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    Passward: number[] | Buffer,
  ): Promise<void> {
    if (Passward.length !== AddressMapping.Sender_EDIDSpaceOccupancy)
      throw new TypeError(`Invalid buffer size: ${Passward.length}`);
    const req = new Request(Passward, bBroadcast, 'SetSender_EDIDSpace');
    req.destination = addr;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Sender_EDIDSpaceAddr;
    await this.connection.send(req);
  }
  // #7430
  async ReadSender_EdidInterlacedFlag(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.EdidInterlacedFlagOccupancy,
      'ReadSender_EdidInterlacedFlag',
    );
    req.destination = addr;
    req.address = AddressMapping.EdidInterlacedFlagAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #7459
  async ReadSender_NewFrame(addr: number): Promise<number> {
    const req = new Request(AddressMapping.Sender_NewFrameOccupancy, 'ReadSender_NewFrame');
    req.destination = addr;
    req.address = AddressMapping.Sender_NewFrameAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #7468
  async ReadSender_ScreenConfigSpace(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Sender_ScreenConfigSpaceOccupancy,
      'ReadSender_ScreenConfigSpace',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_ScreenConfigSpaceAddr;
    return (await this.connection.send(req)).data;
  }
  // #7488
  async SetSender_ScreenConfigSpace(
    addr: number,
    bBroadcast: boolean,
    screenConfig: number[] | Buffer,
  ): Promise<void> {
    if (screenConfig.length !== AddressMapping.Sender_ScreenConfigSpaceOccupancy)
      throw new TypeError(`Invalid buffer size: ${screenConfig.length}`);
    const req = new Request(screenConfig, bBroadcast, 'SetSender_ScreenConfigSpace');
    req.destination = addr;
    req.address = AddressMapping.Sender_ScreenConfigSpaceAddr;
    await this.connection.send(req);
  }
  // #7497
  async ReadSender_ScreenConfigFlagSpace(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.Sender_ScreenConfigFlagOccupancy,
      'ReadSender_ScreenConfigFlagSpace',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_ScreenConfigFlagAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #7517
  async SetSender_ScreenConfigFlagSpace(
    addr: number,
    bBroadcast: boolean,
    screenConfig: number[] | Buffer,
  ): Promise<void> {
    if (screenConfig.length !== AddressMapping.Sender_ScreenConfigFlagOccupancy)
      throw new TypeError(`Invalid buffer size: ${screenConfig.length}`);
    const req = new Request(screenConfig, bBroadcast, 'SetSender_ScreenConfigFlagSpace');
    req.destination = addr;
    req.address = AddressMapping.Sender_ScreenConfigFlagAddr;
    await this.connection.send(req);
  }
  // #7526
  async ReadSender_RedundantStateSpace(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Sender_RedundantStateSpaceOccupancy,
      'ReadSender_RedundantStateSpace',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_RedundantStateSpaceAddr;
    return (await this.connection.send(req)).data;
  }
  // #7546
  async SetSender_RedundantStateSpace(
    addr: number,
    bBroadcast: boolean,
    redundantState: number[] | Buffer,
  ): Promise<void> {
    if (redundantState.length !== AddressMapping.Sender_RedundantStateSpaceOccupancy)
      throw new TypeError(`Invalid buffer size: ${redundantState.length}`);
    const req = new Request(redundantState, bBroadcast, 'SetSender_RedundantStateSpace');
    req.destination = addr;
    req.address = AddressMapping.Sender_RedundantStateSpaceAddr;
    await this.connection.send(req);
  }
  // #7555
  async ReadSender_RedundantStateNewSpace(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Sender_RedundantStateSpaceOccupancy,
      'ReadSender_RedundantStateNewSpace',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_RedundantStateSpaceNewAddr;
    return (await this.connection.send(req)).data;
  }
  // #7575
  async SetSender_RedundantStateNewSpace(
    addr: number,
    bBroadcast: boolean,
    redundantState: number[] | Buffer,
  ): Promise<void> {
    if (redundantState.length !== AddressMapping.Sender_RedundantStateSpaceOccupancy)
      throw new TypeError(`Invalid buffer size: ${redundantState.length}`);
    const req = new Request(redundantState, bBroadcast, 'SetSender_RedundantStateNewSpace');
    req.destination = addr;
    req.address = AddressMapping.Sender_RedundantStateSpaceNewAddr;
    await this.connection.send(req);
  }
  // #7584
  async ReadSender_RedundantStateSpaceAllData(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Sender_AllDataSpaceOccupancy,
      'ReadSender_RedundantStateSpaceAllData',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_AllDataAddr;
    return (await this.connection.send(req)).data;
  }
  // #7636
  async ReadSender_RedundantStateOver32SpaceAllData(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Sender_AllData32SpaceOccupancy,
      'ReadSender_RedundantStateOver32SpaceAllData',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_All32DataAddr;
    return (await this.connection.send(req)).data;
  }
  // #7656
  async ReadSender_Enable3DStateSpace(addr: number): Promise<number> {
    const req = new Request(AddressMapping.Enable3DOccupancy, 'ReadSender_Enable3DStateSpace');
    req.destination = addr;
    req.address = AddressMapping.Enable3DAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #7676
  async SetSender_Enable3DStateSpace(
    addr: number,
    bBroadcast: boolean,
    enable3DState: number,
  ): Promise<void> {
    const req = new Request([enable3DState], bBroadcast, 'SetSender_Enable3DStateSpace');
    req.destination = addr;
    req.address = AddressMapping.Enable3DAddr;
    await this.connection.send(req);
  }
  // #7687
  async ReadSender_ThreeDPerSpace(addr: number): Promise<number> {
    const req = new Request(AddressMapping.ThreeDPerOccupancy, 'ReadSender_ThreeDPerSpace');
    req.destination = addr;
    req.address = AddressMapping.ThreeDPerAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #7707
  async SetSender_ThreeDPerSpace(
    addr: number,
    bBroadcast: boolean,
    enable3DState: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(enable3DState, bBroadcast, 'SetSender_ThreeDPerSpace');
    req.destination = addr;
    req.address = AddressMapping.ThreeDPerAddr;
    await this.connection.send(req);
  }
  // #7716
  async SetFlagEnableAccelerate(addr: number, bBroadcast: boolean, isOpen: boolean): Promise<void> {
    const req = new Request(isOpen ? [1] : [0], bBroadcast, 'SetFlagEnableAccelerate');
    req.destination = addr;
    req.address = AddressMapping.Sender_SetFlagForRemove3SecondAddr;
    await this.connection.send(req);
  }
  // #7734
  async ReadSender_OpticalWorkMode(addr: number): Promise<number> {
    const req = new Request(AddressMapping.OpticalWorkModeOccupancy, 'ReadSender_OpticalWorkMode');
    req.destination = addr;
    req.address = AddressMapping.OpticalWorkModeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #7761
  async SetSender_OpticalWorkMode(
    addr: number,
    bBroadcast: boolean,
    opticalWorkMode: OpticalWorkModeEnum,
  ): Promise<void> {
    const $data = encodeUIntLE(opticalWorkMode, AddressMapping.OpticalWorkModeOccupancy);
    const req = new Request($data, bBroadcast, 'SetSender_OpticalWorkMode');
    req.destination = addr;
    req.address = AddressMapping.OpticalWorkModeAddr;
    await this.connection.send(req);
  }
  // #7771
  async ReadSender_HDRState(addr: number): Promise<number> {
    const req = new Request(AddressMapping.HDREnableInfoOccupancy, 'ReadSender_HDRState');
    req.destination = addr;
    req.address = AddressMapping.HDRInfoAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #7791
  async ReadSender_HDRInfo(addr: number): Promise<number> {
    const req = new Request(AddressMapping.HDRInfoOccupancy, 'ReadSender_HDRInfo');
    req.destination = addr;
    req.address = AddressMapping.HDRInfoAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #7811
  async SetSender_HDRState(
    addr: number,
    bBroadcast: boolean,
    enableHDRState: boolean,
  ): Promise<void> {
    const req = new Request(enableHDRState ? [88] : [0], bBroadcast, 'SetSender_HDRState');
    req.destination = addr;
    req.address = AddressMapping.HDRInfoAddr;
    await this.connection.send(req);
  }
  // #7829
  async ReadSender_HDR10MinLum(addr: number): Promise<number> {
    const req = new Request(AddressMapping.HDR10MinLumOccupancy, 'ReadSender_HDR10MinLum');
    req.destination = addr;
    req.address = AddressMapping.HDR10MinLum;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #7849
  async SetSender_HDR10MinLum(
    addr: number,
    bBroadcast: boolean,
    HDR10MinLum: number,
  ): Promise<void> {
    const req = new Request([HDR10MinLum], bBroadcast, 'SetSender_HDR10MinLum');
    req.destination = addr;
    req.address = AddressMapping.HDR10MinLum;
    await this.connection.send(req);
  }
  // #7860
  async SetSender_ScreenPeakLight(
    addr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.HDRScreenPeakLightOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'SetSender_ScreenPeakLight');
    req.destination = addr;
    req.address = AddressMapping.HDRScreenPeakLightAddr;
    await this.connection.send(req);
  }
  // #7869
  async SetSender_AmbientLight(
    addr: number,
    bBroadcast: boolean,
    HDRAmbientLight: number,
  ): Promise<void> {
    const req = new Request([HDRAmbientLight], bBroadcast, 'SetSender_AmbientLight');
    req.destination = addr;
    req.address = AddressMapping.HDRAmbientLightAddr;
    await this.connection.send(req);
  }
  // #7880
  async SetSender_HLGModel(
    addr: number,
    bBroadcast: boolean,
    hLGModel: HLGModelEnum,
  ): Promise<void> {
    const $data = encodeUIntLE(hLGModel, AddressMapping.HLGModelOccupancy);
    const req = new Request($data, bBroadcast, 'SetSender_HLGModel');
    req.destination = addr;
    req.address = AddressMapping.HLGModelAddr;
    await this.connection.send(req);
  }
  // #7908
  async ReadSender_HLGModel(addr: number): Promise<number> {
    const req = new Request(AddressMapping.HLGModelOccupancy, 'ReadSender_HLGModel');
    req.destination = addr;
    req.address = AddressMapping.HLGModelAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #7917
  async SetSender_GrayDepthAndBit(
    addr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.Sender_GrayDepthAndBitOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'SetSender_GrayDepthAndBit');
    req.destination = addr;
    req.address = AddressMapping.Sender_GrayDepthAndBitAddr;
    await this.connection.send(req);
  }
  // #7926
  async SetSender_SetHDRType(
    addr: number,
    bBroadcast: boolean,
    hDRType: HDRTypeEnum,
  ): Promise<void> {
    const $data = encodeUIntLE(hDRType, AddressMapping.HDREnableInfoOccupancy);
    const req = new Request($data, bBroadcast, 'SetSender_SetHDRType');
    req.destination = addr;
    req.address = AddressMapping.HDRInfoAddr;
    await this.connection.send(req);
  }
  // #7936
  async ReadSender_IsSupportBackUpTestMode(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.IsSupportBackUpTestModeOccupancy,
      'ReadSender_IsSupportBackUpTestMode',
    );
    req.destination = addr;
    req.address = AddressMapping.IsSupportBackUpTestModeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #7959
  async SetSender_BackUpTestMode(
    addr: number,
    bBroadcast: boolean,
    backUpTestMode: boolean,
  ): Promise<void> {
    const req = new Request(backUpTestMode ? [1] : [0], bBroadcast, 'SetSender_BackUpTestMode');
    req.destination = addr;
    req.address = AddressMapping.BackUpTestModeAddr;
    await this.connection.send(req);
  }
  // #7977
  async ReadSender_ComplexCfgScreenFlagSpace(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.ComplexCfgScreenFlagOccupancy,
      'ReadSender_ComplexCfgScreenFlagSpace',
    );
    req.destination = addr;
    req.address = AddressMapping.ComplexCfgScreenFlagAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #8000
  async SetSender_ComplexCfgScreenFlagSpace(
    addr: number,
    bBroadcast: boolean,
    IsComplexCfgScreen: boolean,
  ): Promise<void> {
    const req = new Request(
      IsComplexCfgScreen ? [1] : [0],
      bBroadcast,
      'SetSender_ComplexCfgScreenFlagSpace',
    );
    req.destination = addr;
    req.address = AddressMapping.ComplexCfgScreenFlagAddr;
    await this.connection.send(req);
  }
  // #8014
  async ReadSender_AuthorizeTime(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.Sender_AuthorizeTimeOccupancy,
      'ReadSender_AuthorizeTime',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_AuthorizeTimeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #8035
  async SetSender_AuthorizeTime(
    addr: number,
    bBroadcast: boolean,
    authorizeTimeBytes: number[] | Buffer,
  ): Promise<void> {
    if (authorizeTimeBytes.length !== AddressMapping.Sender_AuthorizeTimeOccupancy)
      throw new TypeError(`Invalid buffer size: ${authorizeTimeBytes.length}`);
    const req = new Request(authorizeTimeBytes, bBroadcast, 'SetSender_AuthorizeTime');
    req.destination = addr;
    req.address = AddressMapping.Sender_AuthorizeTimeAddr;
    await this.connection.send(req);
  }
  // #8044
  async ReadSender_AuthorizePassward(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Sender_AuthorizePasswardOccupancy,
      'ReadSender_AuthorizePassward',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_AuthorizePasswardAddr;
    return (await this.connection.send(req)).data;
  }
  // #8064
  async SetSender_AuthorizePassward(
    addr: number,
    bBroadcast: boolean,
    Passward: number[] | Buffer,
  ): Promise<void> {
    if (Passward.length !== AddressMapping.Sender_AuthorizePasswardOccupancy)
      throw new TypeError(`Invalid buffer size: ${Passward.length}`);
    const req = new Request(Passward, bBroadcast, 'SetSender_AuthorizePassward');
    req.destination = addr;
    req.address = AddressMapping.Sender_AuthorizePasswardAddr;
    await this.connection.send(req);
  }
  // #8073
  async ReadSender_EnableProgramBright(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.Sender_EnableProgramBrightOccupancy,
      'ReadSender_EnableProgramBright',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_EnableProgramBrightAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #8096
  async SetSender_EnableProgramBright(
    addr: number,
    bBroadcast: boolean,
    isEnable: boolean,
  ): Promise<void> {
    const req = new Request([isEnable ? 91 : 255], bBroadcast, 'SetSender_EnableProgramBright');
    req.destination = addr;
    req.address = AddressMapping.Sender_EnableProgramBrightAddr;
    await this.connection.send(req);
  }
  // #8107
  async SetSender_EnableProgramBright_1(
    addr: number,
    bBroadcast: boolean,
    data: number,
  ): Promise<void> {
    const req = new Request([data], bBroadcast, 'SetSender_EnableProgramBright_1');
    req.destination = addr;
    req.address = AddressMapping.Sender_EnableProgramBrightAddr;
    await this.connection.send(req);
  }
  // #8118
  async ReadSender_HWProBrightSegemntCnt(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.Sender_BrightSegemntCntOccupancy,
      'ReadSender_HWProBrightSegemntCnt',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_BrightSegemntCntAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #8143
  async SetSender_HWProBrightSegemntCnt(
    addr: number,
    bBroadcast: boolean,
    segementCnt: number,
  ): Promise<void> {
    const $data = encodeUIntLE(segementCnt, AddressMapping.Sender_BrightSegemntCntOccupancy);
    const req = new Request($data, bBroadcast, 'SetSender_HWProBrightSegemntCnt');
    req.destination = addr;
    req.address = AddressMapping.Sender_BrightSegemntCntAddr;
    await this.connection.send(req);
  }
  // #8154
  async ReadSender_EnablePartBrightOfHWPro(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.Sender_EnablePartOfBrightOccupancy,
      'ReadSender_EnablePartBrightOfHWPro',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_EnablePartOfBrightAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #8177
  async SetSender_EnablePartBrightOfHWPro(
    addr: number,
    bBroadcast: boolean,
    isEnable: boolean,
  ): Promise<void> {
    const req = new Request([isEnable ? 91 : 255], bBroadcast, 'SetSender_EnablePartBrightOfHWPro');
    req.destination = addr;
    req.address = AddressMapping.Sender_EnablePartOfBrightAddr;
    await this.connection.send(req);
  }
  // #8188
  async ReadSender_EnableGammaOfHWPro(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.Sender_EnableGammaOccupancy,
      'ReadSender_EnableGammaOfHWPro',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_EnableGammaAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #8211
  async SetSender_EnableGammaOfHWPro(
    addr: number,
    bBroadcast: boolean,
    isEnable: boolean,
  ): Promise<void> {
    const req = new Request([isEnable ? 91 : 255], bBroadcast, 'SetSender_EnableGammaOfHWPro');
    req.destination = addr;
    req.address = AddressMapping.Sender_EnableGammaAddr;
    await this.connection.send(req);
  }
  // #8222
  async ReadSender_EnableGainOfHWPro(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.Sender_EnableGainOccupancy,
      'ReadSender_EnableGainOfHWPro',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_EnableGainAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #8245
  async SetSender_EnableGainOfHWPro(
    addr: number,
    bBroadcast: boolean,
    isEnable: boolean,
  ): Promise<void> {
    const req = new Request([isEnable ? 91 : 255], bBroadcast, 'SetSender_EnableGainOfHWPro');
    req.destination = addr;
    req.address = AddressMapping.Sender_EnableGainAddr;
    await this.connection.send(req);
  }
  // #8256
  async ReadSender_EnableAndSegementOfHWPro(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Sender_EnableAndSegemntOccupancy,
      'ReadSender_EnableAndSegementOfHWPro',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_EnableAndSegemntAddr;
    return (await this.connection.send(req)).data;
  }
  // #8310
  async SetSender_EnableAndSegementOfHWPro(
    addr: number,
    bBroadcast: boolean,
    isEnableProgram: boolean,
    isEnablePartBright: boolean,
    isEnableGamma: boolean,
    isEnableGain: boolean,
    validSegement: number,
  ): Promise<void> {
    let array: Buffer | null = Buffer.alloc(AddressMapping.Sender_EnableAndSegemntOccupancy);
    let num: number =
      ((AddressMapping.Sender_EnableProgramBrightAddr -
        AddressMapping.Sender_EnableAndSegemntAddr) >>>
        0) |
      0;
    array.writeUInt8((isEnableProgram ? 91 : 255) & 255 & 255, num);
    num =
      ((AddressMapping.Sender_EnablePartOfBrightAddr -
        AddressMapping.Sender_EnableAndSegemntAddr) >>>
        0) |
      0;
    array.writeUInt8((isEnablePartBright ? 91 : 255) & 255 & 255, num);
    num =
      ((AddressMapping.Sender_EnableGammaAddr - AddressMapping.Sender_EnableAndSegemntAddr) >>> 0) |
      0;
    array.writeUInt8((isEnableGamma ? 91 : 255) & 255 & 255, num);
    num =
      ((AddressMapping.Sender_EnableGainAddr - AddressMapping.Sender_EnableAndSegemntAddr) >>> 0) |
      0;
    array.writeUInt8((isEnableGain ? 91 : 255) & 255 & 255, num);
    let bytes: Buffer | null;
    bytes = setterPayload.patchInteger(
      AddressMapping.Sender_BrightSegemntCntOccupancy,
      validSegement,
    );
    num =
      ((AddressMapping.Sender_BrightSegemntCntAddr - AddressMapping.Sender_EnableAndSegemntAddr) >>>
        0) |
      0;
    setterPayload.copy(bytes, 0, array, num, AddressMapping.Sender_BrightSegemntCntOccupancy);
    let num2: number = (AddressMapping.Sender_EnableAndSegemntAddr >>> 16) & 65535;
    let num3: number = AddressMapping.Sender_EnableAndSegemntAddr & 65535;
    if (array.length !== AddressMapping.Sender_EnableAndSegemntOccupancy)
      throw new RangeError('Invalid payload length');
    const req = new Request(array, bBroadcast, 'SetSender_EnableAndSegementOfHWPro');
    req.destination = addr;
    req.address = num2 * 65536 + num3;
    await this.connection.send(req);
  }
  // #8332
  async SetSender_HWProgramBrightInfo(
    addr: number,
    bBroadcast: boolean,
    validTime: Array<Date>,
    validPortList: Array<Array<number>>,
    validGlobalBright: Array<number>,
    validRedBright: Array<number>,
    validGreenBright: Array<number>,
    validBlueBright: Array<number>,
    validVRedBright: Array<number>,
  ): Promise<void> {
    let array: Buffer | null = Buffer.alloc(AddressMapping.Sender_HWProgramBrightInfoccupancy);
    let num: number;
    num =
      ((AddressMapping.Sender_CtrlTimeArrayAddr - AddressMapping.Sender_HWProgramBrightInfoAddr) >>>
        0) |
      0;
    for (let i = 0; i < validTime.length; i++) {
      array.writeUInt8(
        (($data1: number) => ((((($data1 / 10) | 0) << 4) + (($data1 % 10) | 0)) | 0) & 255)(
          setterPayload.at(validTime, i).getHours(),
        ) & 255,
        (num + i) | 0,
      );
      array.writeUInt8(
        (($data2: number) => ((((($data2 / 10) | 0) << 4) + (($data2 % 10) | 0)) | 0) & 255)(
          setterPayload.at(validTime, i).getMinutes(),
        ) & 255,
        (((num + i) | 0) + AddressMapping.Sender_CtrlInfoMaxSegementCnt) | 0,
      );
      array.writeUInt8(
        (($data3: number) => ((((($data3 / 10) | 0) << 4) + (($data3 % 10) | 0)) | 0) & 255)(
          setterPayload.at(validTime, i).getSeconds(),
        ) & 255,
        (((num + i) | 0) + (Math.imul(AddressMapping.Sender_CtrlInfoMaxSegementCnt, 2) | 0)) | 0,
      );
    }
    for (let j = validTime.length; j < AddressMapping.Sender_CtrlInfoMaxSegementCnt; j++) {
      array.writeUInt8(255 & 255, (num + j) | 0);
      array.writeUInt8(
        255 & 255,
        (((num + j) | 0) + AddressMapping.Sender_CtrlInfoMaxSegementCnt) | 0,
      );
      array.writeUInt8(
        255 & 255,
        (((num + j) | 0) + (Math.imul(AddressMapping.Sender_CtrlInfoMaxSegementCnt, 2) | 0)) | 0,
      );
    }
    num =
      ((AddressMapping.Sender_CtrlPortArrayAddr - AddressMapping.Sender_HWProgramBrightInfoAddr) >>>
        0) |
      0;
    let b: number;
    for (let k = 0; k < validPortList.length; k++) {
      b = 0;
      if (setterPayload.at(validPortList, k) !== null) {
        for (let l = 0; l < setterPayload.at(validPortList, k).length; l++) {
          b =
            (b | (Math.pow(2, setterPayload.at(setterPayload.at(validPortList, k), l) | 0) & 255)) &
            255;
        }
      }
      array.writeUInt8(b & 255, (num + k) | 0);
    }
    for (let m = validPortList.length; m < AddressMapping.Sender_CtrlPortArrayOccupancy; m++) {
      array.writeUInt8(0 & 255, (num + m) | 0);
    }
    num =
      ((AddressMapping.Sender_GlobalBrightnessArrayAddr -
        AddressMapping.Sender_HWProgramBrightInfoAddr) >>>
        0) |
      0;
    for (let n = 0; n < validGlobalBright.length; n++) {
      array.writeUInt8(setterPayload.at(validGlobalBright, n) & 255, (num + n) | 0);
    }
    for (
      let num2 = validGlobalBright.length;
      num2 < AddressMapping.Sender_GlobalBrightnessArrayOccupancy;
      num2++
    ) {
      array.writeUInt8(255 & 255, (num + num2) | 0);
    }
    num =
      ((AddressMapping.Sender_RedBrightnessArrayAddr -
        AddressMapping.Sender_HWProgramBrightInfoAddr) >>>
        0) |
      0;
    for (let num3 = 0; num3 < validRedBright.length; num3++) {
      array.writeUInt8(setterPayload.at(validRedBright, num3) & 255, (num + num3) | 0);
    }
    for (
      let num4 = validRedBright.length;
      num4 < AddressMapping.Sender_RedBrightnessArrayOccupancy;
      num4++
    ) {
      array.writeUInt8(255 & 255, (num + num4) | 0);
    }
    num =
      ((AddressMapping.Sender_GreenBrightnessArrayAddr -
        AddressMapping.Sender_HWProgramBrightInfoAddr) >>>
        0) |
      0;
    for (let num5 = 0; num5 < validGreenBright.length; num5++) {
      array.writeUInt8(setterPayload.at(validGreenBright, num5) & 255, (num + num5) | 0);
    }
    for (
      let num6 = validGreenBright.length;
      num6 < AddressMapping.Sender_GreenBrightnessArrayOccupancy;
      num6++
    ) {
      array.writeUInt8(255 & 255, (num + num6) | 0);
    }
    num =
      ((AddressMapping.Sender_BlueBrightnessArrayAddr -
        AddressMapping.Sender_HWProgramBrightInfoAddr) >>>
        0) |
      0;
    for (let num7 = 0; num7 < validBlueBright.length; num7++) {
      array.writeUInt8(setterPayload.at(validBlueBright, num7) & 255, (num + num7) | 0);
    }
    for (
      let num8 = validBlueBright.length;
      num8 < AddressMapping.Sender_BlueBrightnessArrayOccupancy;
      num8++
    ) {
      array.writeUInt8(255 & 255, (num + num8) | 0);
    }
    num =
      ((AddressMapping.Sender_VRedBrightnessArrayAddr -
        AddressMapping.Sender_HWProgramBrightInfoAddr) >>>
        0) |
      0;
    for (let num9 = 0; num9 < validVRedBright.length; num9++) {
      array.writeUInt8(setterPayload.at(validVRedBright, num9) & 255, (num + num9) | 0);
    }
    for (
      let num10 = validVRedBright.length;
      num10 < AddressMapping.Sender_VRedBrightnessArrayOccupancy;
      num10++
    ) {
      array.writeUInt8(255 & 255, (num + num10) | 0);
    }
    let num11: number = (AddressMapping.Sender_HWProgramBrightInfoAddr >>> 16) & 65535;
    let num12: number = AddressMapping.Sender_HWProgramBrightInfoAddr & 65535;
    if (array.length !== AddressMapping.Sender_HWProgramBrightInfoccupancy)
      throw new RangeError('Invalid payload length');
    const req = new Request(array, bBroadcast, 'SetSender_HWProgramBrightInfo');
    req.destination = addr;
    req.address = num11 * 65536 + num12;
    await this.connection.send(req);
  }
  // #8419
  async SetSender_HWProgramAllCtrlInfo(
    addr: number,
    bBroadcast: boolean,
    validTime: Array<Date>,
    validPortList: Array<Array<number>>,
    validGlobalBright: Array<number>,
    validRedBright: Array<number>,
    validGreenBright: Array<number>,
    validBlueBright: Array<number>,
    validVRedBright: Array<number>,
    validGamma: Array<number>,
    validRedGain: Array<number>,
    validGreenGain: Array<number>,
    validBlueGain: Array<number>,
    validVRedGain: Array<number>,
  ): Promise<void> {
    let array: Buffer | null = Buffer.alloc(AddressMapping.Sender_HWProgramAllCtrlInfoccupancy);
    let num: number;
    let bytes: Buffer | null;
    num =
      ((AddressMapping.Sender_CtrlTimeArrayAddr -
        AddressMapping.Sender_HWProgramAllCtrlInfoAddr) >>>
        0) |
      0;
    for (let i = 0; i < validTime.length; i++) {
      array.writeUInt8(
        (($data1: number) => ((((($data1 / 10) | 0) << 4) + (($data1 % 10) | 0)) | 0) & 255)(
          setterPayload.at(validTime, i).getHours(),
        ) & 255,
        (num + i) | 0,
      );
      array.writeUInt8(
        (($data2: number) => ((((($data2 / 10) | 0) << 4) + (($data2 % 10) | 0)) | 0) & 255)(
          setterPayload.at(validTime, i).getMinutes(),
        ) & 255,
        (((num + i) | 0) + AddressMapping.Sender_CtrlInfoMaxSegementCnt) | 0,
      );
      array.writeUInt8(
        (($data3: number) => ((((($data3 / 10) | 0) << 4) + (($data3 % 10) | 0)) | 0) & 255)(
          setterPayload.at(validTime, i).getSeconds(),
        ) & 255,
        (((num + i) | 0) + (Math.imul(AddressMapping.Sender_CtrlInfoMaxSegementCnt, 2) | 0)) | 0,
      );
    }
    for (let j = validTime.length; j < AddressMapping.Sender_CtrlInfoMaxSegementCnt; j++) {
      array.writeUInt8(255 & 255, (num + j) | 0);
      array.writeUInt8(
        255 & 255,
        (((num + j) | 0) + AddressMapping.Sender_CtrlInfoMaxSegementCnt) | 0,
      );
      array.writeUInt8(
        255 & 255,
        (((num + j) | 0) + (Math.imul(AddressMapping.Sender_CtrlInfoMaxSegementCnt, 2) | 0)) | 0,
      );
    }
    num =
      ((AddressMapping.Sender_CtrlPortArrayAddr -
        AddressMapping.Sender_HWProgramAllCtrlInfoAddr) >>>
        0) |
      0;
    let b: number;
    for (let k = 0; k < validPortList.length; k++) {
      b = 0;
      if (setterPayload.at(validPortList, k) !== null) {
        for (let l = 0; l < setterPayload.at(validPortList, k).length; l++) {
          b =
            (b | (Math.pow(2, setterPayload.at(setterPayload.at(validPortList, k), l) | 0) & 255)) &
            255;
        }
      }
      array.writeUInt8(b & 255, (num + k) | 0);
    }
    for (let m = validPortList.length; m < AddressMapping.Sender_CtrlPortArrayOccupancy; m++) {
      array.writeUInt8(0 & 255, (num + m) | 0);
    }
    num =
      ((AddressMapping.Sender_GlobalBrightnessArrayAddr -
        AddressMapping.Sender_HWProgramAllCtrlInfoAddr) >>>
        0) |
      0;
    for (let n = 0; n < validGlobalBright.length; n++) {
      array.writeUInt8(setterPayload.at(validGlobalBright, n) & 255, (num + n) | 0);
    }
    for (
      let num2 = validGlobalBright.length;
      num2 < AddressMapping.Sender_GlobalBrightnessArrayOccupancy;
      num2++
    ) {
      array.writeUInt8(255 & 255, (num + num2) | 0);
    }
    num =
      ((AddressMapping.Sender_RedBrightnessArrayAddr -
        AddressMapping.Sender_HWProgramAllCtrlInfoAddr) >>>
        0) |
      0;
    for (let num3 = 0; num3 < validRedBright.length; num3++) {
      array.writeUInt8(setterPayload.at(validRedBright, num3) & 255, (num + num3) | 0);
    }
    for (
      let num4 = validRedBright.length;
      num4 < AddressMapping.Sender_RedBrightnessArrayOccupancy;
      num4++
    ) {
      array.writeUInt8(255 & 255, (num + num4) | 0);
    }
    num =
      ((AddressMapping.Sender_GreenBrightnessArrayAddr -
        AddressMapping.Sender_HWProgramAllCtrlInfoAddr) >>>
        0) |
      0;
    for (let num5 = 0; num5 < validGreenBright.length; num5++) {
      array.writeUInt8(setterPayload.at(validGreenBright, num5) & 255, (num + num5) | 0);
    }
    for (
      let num6 = validGreenBright.length;
      num6 < AddressMapping.Sender_GreenBrightnessArrayOccupancy;
      num6++
    ) {
      array.writeUInt8(255 & 255, (num + num6) | 0);
    }
    num =
      ((AddressMapping.Sender_BlueBrightnessArrayAddr -
        AddressMapping.Sender_HWProgramAllCtrlInfoAddr) >>>
        0) |
      0;
    for (let num7 = 0; num7 < validBlueBright.length; num7++) {
      array.writeUInt8(setterPayload.at(validBlueBright, num7) & 255, (num + num7) | 0);
    }
    for (
      let num8 = validBlueBright.length;
      num8 < AddressMapping.Sender_BlueBrightnessArrayOccupancy;
      num8++
    ) {
      array.writeUInt8(255 & 255, (num + num8) | 0);
    }
    num =
      ((AddressMapping.Sender_VRedBrightnessArrayAddr -
        AddressMapping.Sender_HWProgramAllCtrlInfoAddr) >>>
        0) |
      0;
    for (let num9 = 0; num9 < validVRedBright.length; num9++) {
      array.writeUInt8(setterPayload.at(validVRedBright, num9) & 255, (num + num9) | 0);
    }
    for (
      let num10 = validVRedBright.length;
      num10 < AddressMapping.Sender_VRedBrightnessArrayOccupancy;
      num10++
    ) {
      array.writeUInt8(255 & 255, (num + num10) | 0);
    }
    num =
      ((AddressMapping.Sender_GammaArrayAddr - AddressMapping.Sender_HWProgramAllCtrlInfoAddr) >>>
        0) |
      0;
    for (let num11 = 0; num11 < validGamma.length; num11++) {
      array.writeUInt8(setterPayload.at(validGamma, num11) & 255, (num + num11) | 0);
    }
    for (
      let num12 = validGamma.length;
      num12 < AddressMapping.Sender_GammaArrayOccupancy;
      num12++
    ) {
      array.writeUInt8(255 & 255, (num + num12) | 0);
    }
    num =
      ((AddressMapping.Sender_RedGainArrayAddr - AddressMapping.Sender_HWProgramAllCtrlInfoAddr) >>>
        0) |
      0;
    for (let num13 = 0; num13 < validRedGain.length; num13++) {
      bytes = setterPayload.patchInteger(
        AddressMapping.Sender_RedGainValueOccupancy,
        setterPayload.at(validRedGain, num13),
      );
      setterPayload.copy(
        bytes,
        0,
        array,
        (num + (Math.imul(num13, AddressMapping.Sender_RedGainValueOccupancy) | 0)) | 0,
        AddressMapping.Sender_RedGainValueOccupancy,
      );
    }
    for (
      let num14 = Math.imul(validRedGain.length, AddressMapping.Sender_RedGainValueOccupancy) | 0;
      num14 < AddressMapping.Sender_RedGainArrayOccupancy;
      num14++
    ) {
      array.writeUInt8(255 & 255, (num + num14) | 0);
    }
    num =
      ((AddressMapping.Sender_GreenGainArrayAddr -
        AddressMapping.Sender_HWProgramAllCtrlInfoAddr) >>>
        0) |
      0;
    for (let num15 = 0; num15 < validGreenGain.length; num15++) {
      bytes = setterPayload.patchInteger(
        AddressMapping.Sender_GreenGainValueOccupancy,
        setterPayload.at(validRedGain, num15),
      );
      setterPayload.copy(
        bytes,
        0,
        array,
        (num + (Math.imul(num15, AddressMapping.Sender_GreenGainValueOccupancy) | 0)) | 0,
        AddressMapping.Sender_GreenGainValueOccupancy,
      );
    }
    for (
      let num16 =
        Math.imul(validGreenGain.length, AddressMapping.Sender_GreenGainValueOccupancy) | 0;
      num16 < AddressMapping.Sender_GreenGainArrayOccupancy;
      num16++
    ) {
      array.writeUInt8(255 & 255, (num + num16) | 0);
    }
    num =
      ((AddressMapping.Sender_BlueGainArrayAddr -
        AddressMapping.Sender_HWProgramAllCtrlInfoAddr) >>>
        0) |
      0;
    for (let num17 = 0; num17 < validBlueGain.length; num17++) {
      bytes = setterPayload.patchInteger(
        AddressMapping.Sender_BlueGainValueOccupancy,
        setterPayload.at(validBlueGain, num17),
      );
      setterPayload.copy(
        bytes,
        0,
        array,
        (num + (Math.imul(num17, AddressMapping.Sender_BlueGainValueOccupancy) | 0)) | 0,
        AddressMapping.Sender_GreenGainValueOccupancy,
      );
    }
    for (
      let num18 = Math.imul(validBlueGain.length, AddressMapping.Sender_BlueGainValueOccupancy) | 0;
      num18 < AddressMapping.Sender_BlueGainArrayOccupancy;
      num18++
    ) {
      array.writeUInt8(255 & 255, (num + num18) | 0);
    }
    num =
      ((AddressMapping.Sender_VRedGainArrayAddr -
        AddressMapping.Sender_HWProgramAllCtrlInfoAddr) >>>
        0) |
      0;
    for (let num19 = 0; num19 < validVRedGain.length; num19++) {
      bytes = setterPayload.patchInteger(
        AddressMapping.Sender_VRedGainValueOccupancy,
        setterPayload.at(validVRedGain, num19),
      );
      setterPayload.copy(
        bytes,
        0,
        array,
        (num + (Math.imul(num19, AddressMapping.Sender_VRedGainValueOccupancy) | 0)) | 0,
        AddressMapping.Sender_GreenGainValueOccupancy,
      );
    }
    for (
      let num20 = Math.imul(validVRedGain.length, AddressMapping.Sender_VRedGainValueOccupancy) | 0;
      num20 < AddressMapping.Sender_VRedGainArrayOccupancy;
      num20++
    ) {
      array.writeUInt8(255 & 255, (num + num20) | 0);
    }
    let num21: number = (AddressMapping.Sender_HWProgramAllCtrlInfoAddr >>> 16) & 65535;
    let num22: number = AddressMapping.Sender_HWProgramAllCtrlInfoAddr & 65535;
    if (array.length !== AddressMapping.Sender_HWProgramAllCtrlInfoccupancy)
      throw new RangeError('Invalid payload length');
    const req = new Request(array, bBroadcast, 'SetSender_HWProgramAllCtrlInfo');
    req.destination = addr;
    req.address = num21 * 65536 + num22;
    await this.connection.send(req);
  }
  // #8556
  async ReadSender_HWProgramAllInfo(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Sender_HWProgramAllInfoccupancy,
      'ReadSender_HWProgramAllInfo',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_HWProgramAllInfoAddr;
    return (await this.connection.send(req)).data;
  }
  // #8765
  async ReadSender_EnableSmartBright(addr: number, dataLength: number): Promise<Buffer> {
    const req = new Request(dataLength, 'ReadSender_EnableSmartBright');
    req.destination = addr;
    req.address = AddressMapping.Sender_EnableProgramBrightAddr;
    return (await this.connection.send(req)).data;
  }
  // #8774
  async SetSender_HWSmartBright(
    addr: number,
    bBoradcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBoradcast, 'SetSender_HWSmartBright');
    req.destination = addr;
    req.address = AddressMapping.Sender_EnableProgramBrightAddr;
    await this.connection.send(req);
  }
  // #8783
  async SetHWSmartBrightIsEnable(
    addr: number,
    bBoradcast: boolean,
    isEnable: boolean,
  ): Promise<void> {
    const req = new Request(isEnable ? [1] : [0], bBoradcast, 'SetHWSmartBrightIsEnable');
    req.destination = addr;
    req.address = AddressMapping.Sender_EnableProgramBrightAddr + 12;
    await this.connection.send(req);
  }
  // #8801
  async ReadSender_HWBrightAdjustType(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.Sender_HWBrightAdjustTypeOccupancy,
      'ReadSender_HWBrightAdjustType',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_HWBrightAdjustTypeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #8828
  async SetSender_HWBrightAdjustType(
    addr: number,
    bBroadcast: boolean,
    enableAutoData: HWBrightAdjustTypeEnum,
  ): Promise<void> {
    const req = new Request(
      enableAutoData === HWBrightAdjustTypeEnum.HWAutoBright
        ? [125]
        : enableAutoData === HWBrightAdjustTypeEnum.HWProgram
          ? [91]
          : [255],
      bBroadcast,
      'SetSender_HWBrightAdjustType',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_HWBrightAdjustTypeAddr;
    await this.connection.send(req);
  }
  // #8851
  async ReadSender_EnableReadHWAutoBright(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.Sender_EnableHWAutoBrightOccupancy,
      'ReadSender_EnableReadHWAutoBright',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_EnableHWAutoBrightAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #8874
  async SetSender_EnableHWAutoBright(
    addr: number,
    bBroadcast: boolean,
    enableAutoData: boolean,
  ): Promise<void> {
    const req = new Request(
      enableAutoData ? [125] : [255],
      bBroadcast,
      'SetSender_EnableHWAutoBright',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_EnableHWAutoBrightAddr;
    await this.connection.send(req);
  }
  // #8893
  async ReadSender_ReadHWAutoBright(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Sender_HWAutoBrightOccupancy,
      'ReadSender_ReadHWAutoBright',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_HWAutoBrightAddr;
    return (await this.connection.send(req)).data;
  }
  SetSender_WriteHWAutoBright = (): void => {
    throw new TypeError('Not implemented');
  };
  // #8924
  async ReadSender_EnableDVIEncrypt(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.Sender_EnableDVIEncryptOccupancy,
      'ReadSender_EnableDVIEncrypt',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_EnableDVIEncryptAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #8955
  async SetSender_EnableDVIEncrypt(
    addr: number,
    bBroadcast: boolean,
    encryptType: DVIEncryptTypeEnum,
  ): Promise<void> {
    const req = new Request(
      encryptType === DVIEncryptTypeEnum.EnableEncrypt
        ? [72]
        : encryptType === DVIEncryptTypeEnum.DisableEncrypt
          ? [139]
          : encryptType === DVIEncryptTypeEnum.None
            ? [255]
            : [0],
      bBroadcast,
      'SetSender_EnableDVIEncrypt',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_EnableDVIEncryptAddr;
    await this.connection.send(req);
  }
  // #8977
  async Sender_UnLock(addr: number, bBroadcast: boolean, passWord: number): Promise<void> {
    const $data = encodeUIntLE(passWord, AddressMapping.Sender_UnLockOccupancy);
    const req = new Request($data, bBroadcast, 'Sender_UnLock');
    req.destination = addr;
    req.address = AddressMapping.Sender_UnLockAddr;
    await this.connection.send(req);
  }
  // #8987
  async Scaner_UnLock(addr: number, bBroadcast: boolean, passWord: number): Promise<void> {
    const $data = encodeUIntLE(passWord, AddressMapping.Scaner_UnLockOccupancy);
    const req = new Request($data, bBroadcast, 'Scaner_UnLock');
    req.destination = addr;
    req.address = AddressMapping.Scaner_UnLockAddr;
    await this.connection.send(req);
  }
  // #8997
  async ReadUseRecordInfo(addr: number, offaddr: number): Promise<Buffer> {
    const req = new Request(AddressMapping.UseRecordInfoOccupancy, 'ReadUseRecordInfo');
    req.destination = addr;
    req.address = AddressMapping.UseRecordInfoAddr + offaddr;
    return (await this.connection.send(req)).data;
  }
  // #9017
  async ReadSender_EncryptKeyLength(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.Sender_EncryptKeyLengthOccupancy,
      'ReadSender_EncryptKeyLength',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_EncryptKeyLengthAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #9037
  async SetSender_EncryptKeyLength(
    addr: number,
    bBroadcast: boolean,
    keyLength: number,
  ): Promise<void> {
    const $data = encodeUIntLE(keyLength, AddressMapping.Sender_EncryptKeyLengthOccupancy);
    const req = new Request($data, bBroadcast, 'SetSender_EncryptKeyLength');
    req.destination = addr;
    req.address = AddressMapping.Sender_EncryptKeyLengthAddr;
    await this.connection.send(req);
  }
  // #9047
  async ReadSender_EncryptKey(addr: number): Promise<Buffer> {
    const req = new Request(AddressMapping.Sender_EncryptKeyOccupancy, 'ReadSender_EncryptKey');
    req.destination = addr;
    req.address = AddressMapping.Sender_EncryptKeyAddr;
    return (await this.connection.send(req)).data;
  }
  // #9067
  async SetSender_EncryptKey(
    addr: number,
    bBroadcast: boolean,
    key: number[] | Buffer,
  ): Promise<void> {
    if (key.length !== AddressMapping.Sender_EncryptKeyOccupancy)
      throw new TypeError(`Invalid buffer size: ${key.length}`);
    const req = new Request(key, bBroadcast, 'SetSender_EncryptKey');
    req.destination = addr;
    req.address = AddressMapping.Sender_EncryptKeyAddr;
    await this.connection.send(req);
  }
  // #9076
  async ReadSender_EncryptKeyRegion(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Sender_EncryptKeyRegionOccupancy,
      'ReadSender_EncryptKeyRegion',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_EncryptKeyRegionAddr;
    return (await this.connection.send(req)).data;
  }
  // #9132
  async SetSender_EncryptKeyRegion(
    addr: number,
    bBroadcast: boolean,
    region1: {
      Height: number;
      Width: number;
      X: number;
      Y: number;
    },
    region2: {
      Height: number;
      Width: number;
      X: number;
      Y: number;
    },
    region3: {
      Height: number;
      Width: number;
      X: number;
      Y: number;
    },
    region4: {
      Height: number;
      Width: number;
      X: number;
      Y: number;
    },
  ): Promise<void> {
    let data: Buffer | null = Buffer.alloc(AddressMapping.Sender_EncryptKeyRegionOccupancy);
    let num: number =
      (AddressMapping.Sender_EncryptKeyRegionOccupancy /
        AddressMapping.Sender_EncryptKeyRegionNum) |
      0;
    data = ((
      $beginIndex1: number,
      $region1: {
        Height: number;
        Width: number;
        X: number;
        Y: number;
      },
      $data1: Buffer,
    ) => {
      $data1.writeUInt8($region1.X & 255 & 255, $beginIndex1);
      $data1.writeUInt8(($region1.X >> 8) & 255 & 255, ($beginIndex1 + 1) | 0);
      $beginIndex1 = ($beginIndex1 + AddressMapping.Sender_OneKeyOffsetXOccupancy) | 0;
      $data1.writeUInt8($region1.Y & 255 & 255, $beginIndex1);
      $data1.writeUInt8(($region1.Y >> 8) & 255 & 255, ($beginIndex1 + 1) | 0);
      $beginIndex1 = ($beginIndex1 + AddressMapping.Sender_OneKeyOffsetYOccupancy) | 0;
      $data1.writeUInt8($region1.Width & 255 & 255, $beginIndex1);
      $beginIndex1 = ($beginIndex1 + AddressMapping.Sender_OneKeyWidthOccupancy) | 0;
      $data1.writeUInt8($region1.Height & 255 & 255, $beginIndex1);
      if ($data1 === null) throw new RangeError('Invalid MakeDVIEncryptKeyRegion argument');
      return $data1;
    })(0, region1, data);
    data = ((
      $beginIndex2: number,
      $region2: {
        Height: number;
        Width: number;
        X: number;
        Y: number;
      },
      $data2: Buffer,
    ) => {
      $data2.writeUInt8($region2.X & 255 & 255, $beginIndex2);
      $data2.writeUInt8(($region2.X >> 8) & 255 & 255, ($beginIndex2 + 1) | 0);
      $beginIndex2 = ($beginIndex2 + AddressMapping.Sender_OneKeyOffsetXOccupancy) | 0;
      $data2.writeUInt8($region2.Y & 255 & 255, $beginIndex2);
      $data2.writeUInt8(($region2.Y >> 8) & 255 & 255, ($beginIndex2 + 1) | 0);
      $beginIndex2 = ($beginIndex2 + AddressMapping.Sender_OneKeyOffsetYOccupancy) | 0;
      $data2.writeUInt8($region2.Width & 255 & 255, $beginIndex2);
      $beginIndex2 = ($beginIndex2 + AddressMapping.Sender_OneKeyWidthOccupancy) | 0;
      $data2.writeUInt8($region2.Height & 255 & 255, $beginIndex2);
      if ($data2 === null) throw new RangeError('Invalid MakeDVIEncryptKeyRegion argument');
      return $data2;
    })(num, region2, data);
    data = ((
      $beginIndex3: number,
      $region3: {
        Height: number;
        Width: number;
        X: number;
        Y: number;
      },
      $data3: Buffer,
    ) => {
      $data3.writeUInt8($region3.X & 255 & 255, $beginIndex3);
      $data3.writeUInt8(($region3.X >> 8) & 255 & 255, ($beginIndex3 + 1) | 0);
      $beginIndex3 = ($beginIndex3 + AddressMapping.Sender_OneKeyOffsetXOccupancy) | 0;
      $data3.writeUInt8($region3.Y & 255 & 255, $beginIndex3);
      $data3.writeUInt8(($region3.Y >> 8) & 255 & 255, ($beginIndex3 + 1) | 0);
      $beginIndex3 = ($beginIndex3 + AddressMapping.Sender_OneKeyOffsetYOccupancy) | 0;
      $data3.writeUInt8($region3.Width & 255 & 255, $beginIndex3);
      $beginIndex3 = ($beginIndex3 + AddressMapping.Sender_OneKeyWidthOccupancy) | 0;
      $data3.writeUInt8($region3.Height & 255 & 255, $beginIndex3);
      if ($data3 === null) throw new RangeError('Invalid MakeDVIEncryptKeyRegion argument');
      return $data3;
    })(Math.imul(num, 2) | 0, region3, data);
    data = ((
      $beginIndex4: number,
      $region4: {
        Height: number;
        Width: number;
        X: number;
        Y: number;
      },
      $data4: Buffer,
    ) => {
      $data4.writeUInt8($region4.X & 255 & 255, $beginIndex4);
      $data4.writeUInt8(($region4.X >> 8) & 255 & 255, ($beginIndex4 + 1) | 0);
      $beginIndex4 = ($beginIndex4 + AddressMapping.Sender_OneKeyOffsetXOccupancy) | 0;
      $data4.writeUInt8($region4.Y & 255 & 255, $beginIndex4);
      $data4.writeUInt8(($region4.Y >> 8) & 255 & 255, ($beginIndex4 + 1) | 0);
      $beginIndex4 = ($beginIndex4 + AddressMapping.Sender_OneKeyOffsetYOccupancy) | 0;
      $data4.writeUInt8($region4.Width & 255 & 255, $beginIndex4);
      $beginIndex4 = ($beginIndex4 + AddressMapping.Sender_OneKeyWidthOccupancy) | 0;
      $data4.writeUInt8($region4.Height & 255 & 255, $beginIndex4);
      if ($data4 === null) throw new RangeError('Invalid MakeDVIEncryptKeyRegion argument');
      return $data4;
    })(Math.imul(num, 3) | 0, region4, data);
    let num2: number = (AddressMapping.Sender_EncryptKeyRegionAddr >>> 16) & 65535;
    let num3: number = AddressMapping.Sender_EncryptKeyRegionAddr & 65535;
    if (data.length !== AddressMapping.Sender_EncryptKeyRegionOccupancy)
      throw new RangeError('Invalid payload length');
    const req = new Request(data, bBroadcast, 'SetSender_EncryptKeyRegion');
    req.destination = addr;
    req.address = num2 * 65536 + num3;
    await this.connection.send(req);
  }
  // #9147
  async ReadSender_EncryptPassword(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Sender_EncryptPasswordOccupancy,
      'ReadSender_EncryptPassword',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_EncryptPasswordAddr;
    return (await this.connection.send(req)).data;
  }
  // #9167
  async SetSender_EncryptPassword(
    addr: number,
    bBroadcast: boolean,
    Passward: number[] | Buffer,
  ): Promise<void> {
    if (Passward.length !== AddressMapping.Sender_EncryptPasswordOccupancy)
      throw new TypeError(`Invalid buffer size: ${Passward.length}`);
    const req = new Request(Passward, bBroadcast, 'SetSender_EncryptPassword');
    req.destination = addr;
    req.address = AddressMapping.Sender_EncryptPasswordAddr;
    await this.connection.send(req);
  }
  // #9176
  async ReadSender_DVIResolutionWidth(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.Sender_DVIWidthOccupancy,
      'ReadSender_DVIResolutionWidth',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_DVIWidthAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #9196
  async SetSender_DVIResolutionWidth(
    addr: number,
    bBroadcast: boolean,
    dviWidth: number,
  ): Promise<void> {
    const $data = encodeUIntLE(dviWidth, AddressMapping.Sender_DVIWidthOccupancy);
    const req = new Request($data, bBroadcast, 'SetSender_DVIResolutionWidth');
    req.destination = addr;
    req.address = AddressMapping.Sender_DVIWidthAddr;
    await this.connection.send(req);
  }
  // #9206
  async ReadSender_DVIResolutionHeight(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.Sender_DVIHeightOccupancy,
      'ReadSender_DVIResolutionHeight',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_DVIHeightAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #9226
  async SetSender_DVIResolutionHeight(
    addr: number,
    bBroadcast: boolean,
    dviHeight: number,
  ): Promise<void> {
    const $data = encodeUIntLE(dviHeight, AddressMapping.Sender_DVIWidthOccupancy);
    const req = new Request($data, bBroadcast, 'SetSender_DVIResolutionHeight');
    req.destination = addr;
    req.address = AddressMapping.Sender_DVIHeightAddr;
    await this.connection.send(req);
  }
  // #9236
  async ReadSender_DVIRows(addr: number): Promise<number> {
    const req = new Request(AddressMapping.Sender_DVIRowsOccupancy, 'ReadSender_DVIRows');
    req.destination = addr;
    req.address = AddressMapping.Sender_DVIRowsAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #9256
  async SetSender_DVIRows(addr: number, bBroadcast: boolean, dviRows: number): Promise<void> {
    const $data = encodeUIntLE(dviRows, AddressMapping.Sender_DVIRowsOccupancy);
    const req = new Request($data, bBroadcast, 'SetSender_DVIRows');
    req.destination = addr;
    req.address = AddressMapping.Sender_DVIRowsAddr;
    await this.connection.send(req);
  }
  // #9266
  async ReadSender_DVICols(addr: number): Promise<number> {
    const req = new Request(AddressMapping.Sender_DVIColsOccupancy, 'ReadSender_DVICols');
    req.destination = addr;
    req.address = AddressMapping.Sender_DVIColsAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #9286
  async SetSender_DVICols(addr: number, bBroadcast: boolean, dviCols: number): Promise<void> {
    const $data = encodeUIntLE(dviCols, AddressMapping.Sender_DVIColsOccupancy);
    const req = new Request($data, bBroadcast, 'SetSender_DVICols');
    req.destination = addr;
    req.address = AddressMapping.Sender_DVIColsAddr;
    await this.connection.send(req);
  }
  // #9296
  async ReadSender_EncryptAllInfo(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Sender_EncryptAllInfoOccupancy,
      'ReadSender_EncryptAllInfo',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_EncryptAllInfoAddr;
    return (await this.connection.send(req)).data;
  }
  // #9389
  async SetSender_EncryptAllInfo(
    addr: number,
    bBroadcast: boolean,
    encryptType: DVIEncryptTypeEnum,
    keyLength: number,
    key: number[] | Buffer,
    region1: {
      Height: number;
      Width: number;
      X: number;
      Y: number;
    },
    region2: {
      Height: number;
      Width: number;
      X: number;
      Y: number;
    },
    region3: {
      Height: number;
      Width: number;
      X: number;
      Y: number;
    },
    region4: {
      Height: number;
      Width: number;
      X: number;
      Y: number;
    },
    password: number[] | Buffer,
    dviWidth: number,
    dviHeight: number,
    dviRows: number,
    dviCols: number,
  ): Promise<void> {
    let data: Buffer | null = Buffer.alloc(AddressMapping.Sender_EncryptAllInfoOccupancy);
    let num: number;
    switch (encryptType) {
      case DVIEncryptTypeEnum.EnableEncrypt:
        data.writeUInt8(72 & 255, 0);
        break;
      case DVIEncryptTypeEnum.DisableEncrypt:
        data.writeUInt8(139 & 255, 0);
        break;
      case DVIEncryptTypeEnum.None:
        data.writeUInt8(255 & 255, 0);
        break;
    }
    num =
      ((AddressMapping.Sender_EncryptKeyLengthAddr - AddressMapping.Sender_EncryptAllInfoAddr) >>>
        0) |
      0;
    data.writeUInt8(keyLength & 255 & 255, num);
    num =
      ((AddressMapping.Sender_EncryptKeyAddr - AddressMapping.Sender_EncryptAllInfoAddr) >>> 0) | 0;
    setterPayload.copy(key, 0, data, num, AddressMapping.Sender_EncryptKeyOccupancy);
    num =
      ((AddressMapping.Sender_EncryptKeyRegionAddr - AddressMapping.Sender_EncryptAllInfoAddr) >>>
        0) |
      0;
    let num2: number =
      (AddressMapping.Sender_EncryptKeyRegionOccupancy /
        AddressMapping.Sender_EncryptKeyRegionNum) |
      0;
    data = ((
      $beginIndex1: number,
      $region1: {
        Height: number;
        Width: number;
        X: number;
        Y: number;
      },
      $data1: Buffer,
    ) => {
      $data1.writeUInt8($region1.X & 255 & 255, $beginIndex1);
      $data1.writeUInt8(($region1.X >> 8) & 255 & 255, ($beginIndex1 + 1) | 0);
      $beginIndex1 = ($beginIndex1 + AddressMapping.Sender_OneKeyOffsetXOccupancy) | 0;
      $data1.writeUInt8($region1.Y & 255 & 255, $beginIndex1);
      $data1.writeUInt8(($region1.Y >> 8) & 255 & 255, ($beginIndex1 + 1) | 0);
      $beginIndex1 = ($beginIndex1 + AddressMapping.Sender_OneKeyOffsetYOccupancy) | 0;
      $data1.writeUInt8($region1.Width & 255 & 255, $beginIndex1);
      $beginIndex1 = ($beginIndex1 + AddressMapping.Sender_OneKeyWidthOccupancy) | 0;
      $data1.writeUInt8($region1.Height & 255 & 255, $beginIndex1);
      if ($data1 === null) throw new RangeError('Invalid MakeDVIEncryptKeyRegion argument');
      return $data1;
    })(num, region1, data);
    data = ((
      $beginIndex2: number,
      $region2: {
        Height: number;
        Width: number;
        X: number;
        Y: number;
      },
      $data2: Buffer,
    ) => {
      $data2.writeUInt8($region2.X & 255 & 255, $beginIndex2);
      $data2.writeUInt8(($region2.X >> 8) & 255 & 255, ($beginIndex2 + 1) | 0);
      $beginIndex2 = ($beginIndex2 + AddressMapping.Sender_OneKeyOffsetXOccupancy) | 0;
      $data2.writeUInt8($region2.Y & 255 & 255, $beginIndex2);
      $data2.writeUInt8(($region2.Y >> 8) & 255 & 255, ($beginIndex2 + 1) | 0);
      $beginIndex2 = ($beginIndex2 + AddressMapping.Sender_OneKeyOffsetYOccupancy) | 0;
      $data2.writeUInt8($region2.Width & 255 & 255, $beginIndex2);
      $beginIndex2 = ($beginIndex2 + AddressMapping.Sender_OneKeyWidthOccupancy) | 0;
      $data2.writeUInt8($region2.Height & 255 & 255, $beginIndex2);
      if ($data2 === null) throw new RangeError('Invalid MakeDVIEncryptKeyRegion argument');
      return $data2;
    })((num + num2) | 0, region2, data);
    data = ((
      $beginIndex3: number,
      $region3: {
        Height: number;
        Width: number;
        X: number;
        Y: number;
      },
      $data3: Buffer,
    ) => {
      $data3.writeUInt8($region3.X & 255 & 255, $beginIndex3);
      $data3.writeUInt8(($region3.X >> 8) & 255 & 255, ($beginIndex3 + 1) | 0);
      $beginIndex3 = ($beginIndex3 + AddressMapping.Sender_OneKeyOffsetXOccupancy) | 0;
      $data3.writeUInt8($region3.Y & 255 & 255, $beginIndex3);
      $data3.writeUInt8(($region3.Y >> 8) & 255 & 255, ($beginIndex3 + 1) | 0);
      $beginIndex3 = ($beginIndex3 + AddressMapping.Sender_OneKeyOffsetYOccupancy) | 0;
      $data3.writeUInt8($region3.Width & 255 & 255, $beginIndex3);
      $beginIndex3 = ($beginIndex3 + AddressMapping.Sender_OneKeyWidthOccupancy) | 0;
      $data3.writeUInt8($region3.Height & 255 & 255, $beginIndex3);
      if ($data3 === null) throw new RangeError('Invalid MakeDVIEncryptKeyRegion argument');
      return $data3;
    })((num + (Math.imul(num2, 2) | 0)) | 0, region3, data);
    data = ((
      $beginIndex4: number,
      $region4: {
        Height: number;
        Width: number;
        X: number;
        Y: number;
      },
      $data4: Buffer,
    ) => {
      $data4.writeUInt8($region4.X & 255 & 255, $beginIndex4);
      $data4.writeUInt8(($region4.X >> 8) & 255 & 255, ($beginIndex4 + 1) | 0);
      $beginIndex4 = ($beginIndex4 + AddressMapping.Sender_OneKeyOffsetXOccupancy) | 0;
      $data4.writeUInt8($region4.Y & 255 & 255, $beginIndex4);
      $data4.writeUInt8(($region4.Y >> 8) & 255 & 255, ($beginIndex4 + 1) | 0);
      $beginIndex4 = ($beginIndex4 + AddressMapping.Sender_OneKeyOffsetYOccupancy) | 0;
      $data4.writeUInt8($region4.Width & 255 & 255, $beginIndex4);
      $beginIndex4 = ($beginIndex4 + AddressMapping.Sender_OneKeyWidthOccupancy) | 0;
      $data4.writeUInt8($region4.Height & 255 & 255, $beginIndex4);
      if ($data4 === null) throw new RangeError('Invalid MakeDVIEncryptKeyRegion argument');
      return $data4;
    })((num + (Math.imul(num2, 3) | 0)) | 0, region4, data);
    num =
      ((AddressMapping.Sender_EncryptPasswordAddr - AddressMapping.Sender_EncryptAllInfoAddr) >>>
        0) |
      0;
    setterPayload.copy(password, 0, data, num, AddressMapping.Sender_EncryptPasswordOccupancy);
    let bytes: Buffer | null;
    bytes = setterPayload.patchInteger(AddressMapping.Sender_DVIWidthOccupancy, dviWidth);
    num =
      ((AddressMapping.Sender_DVIWidthAddr - AddressMapping.Sender_EncryptAllInfoAddr) >>> 0) | 0;
    setterPayload.copy(bytes, 0, data, num, AddressMapping.Sender_DVIWidthOccupancy);
    bytes = setterPayload.patchInteger(AddressMapping.Sender_DVIHeightOccupancy, dviHeight);
    num =
      ((AddressMapping.Sender_DVIHeightAddr - AddressMapping.Sender_EncryptAllInfoAddr) >>> 0) | 0;
    setterPayload.copy(bytes, 0, data, num, AddressMapping.Sender_DVIHeightOccupancy);
    bytes = setterPayload.patchInteger(AddressMapping.Sender_DVIRowsOccupancy, dviRows);
    num =
      ((AddressMapping.Sender_DVIRowsAddr - AddressMapping.Sender_EncryptAllInfoAddr) >>> 0) | 0;
    setterPayload.copy(bytes, 0, data, num, AddressMapping.Sender_DVIRowsOccupancy);
    bytes = setterPayload.patchInteger(AddressMapping.Sender_DVIColsOccupancy, dviCols);
    num =
      ((AddressMapping.Sender_DVIColsAddr - AddressMapping.Sender_EncryptAllInfoAddr) >>> 0) | 0;
    setterPayload.copy(bytes, 0, data, num, AddressMapping.Sender_DVIColsOccupancy);
    let num3: number = (AddressMapping.Sender_EncryptAllInfoAddr >>> 16) & 65535;
    let num4: number = AddressMapping.Sender_EncryptAllInfoAddr & 65535;
    if (data.length !== AddressMapping.Sender_EncryptAllInfoOccupancy)
      throw new RangeError('Invalid payload length');
    const req = new Request(data, bBroadcast, 'SetSender_EncryptAllInfo');
    req.destination = addr;
    req.address = num3 * 65536 + num4;
    await this.connection.send(req);
  }
  // #9437
  async SetSender_ResetDVIEncrypt(addr: number, bBroadcast: boolean): Promise<void> {
    let array: Buffer | null = Buffer.alloc(AddressMapping.Sender_EncryptAllInfoOccupancy);
    for (let i = 0; i < AddressMapping.Sender_EncryptAllInfoOccupancy; i++) {
      array.writeUInt8(255 & 255, i);
    }
    let num: number = (AddressMapping.Sender_EnableDVIEncryptAddr >>> 16) & 65535;
    let num2: number = AddressMapping.Sender_EnableDVIEncryptAddr & 65535;
    if (array.length !== AddressMapping.Sender_EncryptAllInfoOccupancy)
      throw new RangeError('Invalid payload length');
    const req = new Request(array, bBroadcast, 'SetSender_ResetDVIEncrypt');
    req.destination = addr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #9550
  async SetSender_10bitGammaValue(
    addr: number,
    bBroadcast: boolean,
    gammaValue: number,
  ): Promise<void> {
    const req = new Request([gammaValue], bBroadcast, 'SetSender_10bitGammaValue');
    req.destination = addr;
    req.address = AddressMapping.Sender_10bitGammaValueAddr;
    await this.connection.send(req);
  }
  // #9559
  async ReadSender_10bitGammaValue(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.Sender_10bitGammaValueOccupancy,
      'ReadSender_10bitGammaValue',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_10bitGammaValueAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #9568
  async SetSender_12bitGammaValue(
    addr: number,
    bBroadcast: boolean,
    gammaValue: number,
  ): Promise<void> {
    const req = new Request([gammaValue], bBroadcast, 'SetSender_12bitGammaValue');
    req.destination = addr;
    req.address = AddressMapping.Sender_12bitGammaValueAddr;
    await this.connection.send(req);
  }
  // #9577
  async ReadSender_12bitGammaValue(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.Sender_12bitGammaValueOccupancy,
      'ReadSender_12bitGammaValue',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_12bitGammaValueAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #9682
  async ReadDoorSwitchDetection(addr: number): Promise<number> {
    const req = new Request(AddressMapping.DoorSwitchDetectionOccupancy, 'ReadDoorSwitchDetection');
    req.destination = addr;
    req.address = AddressMapping.DoorSwitchDetectionAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #9701
  async SetDoorSwitchDetection(addr: number, bBroadcast: boolean, data: number): Promise<void> {
    const $data = encodeUIntLE(data, AddressMapping.IsDoorSwitchDetectionOccupancy);
    const req = new Request($data, bBroadcast, 'SetDoorSwitchDetection');
    req.destination = addr;
    req.address = AddressMapping.IsDoorSwitchDetectionAddr;
    await this.connection.send(req);
  }
  // #9711
  async SetShowNormal(addr: number, bBroadcast: boolean, data: number): Promise<void> {
    const $data = encodeUIntLE(data, AddressMapping.ShowNormalOccupancy);
    const req = new Request($data, bBroadcast, 'SetShowNormal');
    req.destination = addr;
    req.address = AddressMapping.ShowNormalAddr;
    await this.connection.send(req);
  }
  // #9721
  async SetLCDSwitch(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    tem: number,
  ): Promise<void> {
    const $data = encodeUIntLE(tem, AddressMapping.LCDSwitchOccupancy);
    const req = new Request($data, bBroadcast, 'SetLCDSwitch');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.LCDSwitchAddr;
    await this.connection.send(req);
  }
  // #9732
  async ReadLCDSwitch(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.LCDSwitchOccupancy, 'ReadLCDSwitch');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.LCDSwitchAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #9752
  async SetWorkModeIn660Pro(addr: number, bBroadcast: boolean, data: number): Promise<void> {
    const req = new Request([data], bBroadcast, 'SetWorkModeIn660Pro');
    req.destination = addr;
    req.address = AddressMapping.WorkModeIn660ProAddr;
    await this.connection.send(req);
  }
  // #9763
  async ReadWorkModeIn660Pro(addr: number): Promise<number> {
    const req = new Request(AddressMapping.WorkModeIn660ProOccupancy, 'ReadWorkModeIn660Pro');
    req.destination = addr;
    req.address = AddressMapping.WorkModeIn660ProAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #9772
  async ReadVirtualMap(addr: number): Promise<number> {
    const req = new Request(AddressMapping.VirtualMapOccupancy, 'ReadVirtualMap');
    req.destination = addr;
    req.address = AddressMapping.VirtualMapAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #9792
  async SetVirtualMap(addr: number, bBroadcast: boolean, virtualMap: number): Promise<void> {
    const $data = encodeUIntLE(virtualMap, AddressMapping.VirtualMapOccupancy);
    const req = new Request($data, bBroadcast, 'SetVirtualMap');
    req.destination = addr;
    req.address = AddressMapping.VirtualMapAddr;
    await this.connection.send(req);
  }
  // #9802
  async Set660ConfigFileSendOver(addr: number, bBroadcast: boolean, data: number): Promise<void> {
    const $data = encodeUIntLE(data, AddressMapping.Sender660ConfigFileSendOverOccupancy);
    const req = new Request($data, bBroadcast, 'Set660ConfigFileSendOver');
    req.destination = addr;
    req.address = AddressMapping.Sender660ConfigFileSendOverAddr;
    await this.connection.send(req);
  }
  // #9812
  async ReadSender_VideoScalingMode(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.Sender_VideoScalingModeOccupancy,
      'ReadSender_VideoScalingMode',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_VideoScalingModeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #9832
  async SetSender_VideoScalingMode(
    addr: number,
    bBoradcast: boolean,
    scalingMode: number,
  ): Promise<void> {
    const req = new Request([scalingMode], bBoradcast, 'SetSender_VideoScalingMode');
    req.destination = addr;
    req.address = AddressMapping.Sender_VideoScalingModeAddr;
    await this.connection.send(req);
  }
  // #9842
  async ReadSender_VideoScreenOffset(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.Sender_VideoScreenOffsetOccupancy,
      'ReadSender_VideoScreenOffset',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_VideoScreenOffsetAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #9862
  async SetSender_VideoScreenOffset(
    addr: number,
    bBoradcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.Sender_VideoScreenOffsetOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBoradcast, 'SetSender_VideoScreenOffset');
    req.destination = addr;
    req.address = AddressMapping.Sender_VideoScreenOffsetAddr;
    await this.connection.send(req);
  }
  // #9871
  async ReadSender_VideoInputCut(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Sender_VideoInputCutOccupancy,
      'ReadSender_VideoInputCut',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_VideoInputCutAddr;
    return (await this.connection.send(req)).data;
  }
  // #9891
  async SetSender_VideoInputCut(
    addr: number,
    bBoradcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.Sender_VideoInputCutOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBoradcast, 'SetSender_VideoInputCut');
    req.destination = addr;
    req.address = AddressMapping.Sender_VideoInputCutAddr;
    await this.connection.send(req);
  }
  // #9900
  async ReadSender_VideoWindowRect(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Sender_VideoWindowRectOccupancy,
      'ReadSender_VideoWindowRect',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_VideoWindowRectAddr;
    return (await this.connection.send(req)).data;
  }
  // #9920
  async SetSender_VideoWindowRect(
    addr: number,
    bBoradcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.Sender_VideoWindowRectOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBoradcast, 'SetSender_VideoWindowRect');
    req.destination = addr;
    req.address = AddressMapping.Sender_VideoWindowRectAddr;
    await this.connection.send(req);
  }
  // #9929
  async ReadSender_VideoMosaicData(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Sender_VideoMosaicOccupancy,
      'ReadSender_VideoMosaicData',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_VideoMosaicAddr;
    return (await this.connection.send(req)).data;
  }
  // #9949
  async SetSender_VideoMosaicData(
    addr: number,
    bBoradcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.Sender_VideoMosaicOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBoradcast, 'SetSender_VideoMosaicData');
    req.destination = addr;
    req.address = AddressMapping.Sender_VideoMosaicAddr;
    await this.connection.send(req);
  }
  // #9958
  async ReadSender_InputVedioSource(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.Sender_InputVedioSourceOccupancy,
      'ReadSender_InputVedioSource',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_InputVedioSourceAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #9978
  async SetSender_InputVedioSource(addr: number, bBoradcast: boolean, data: number): Promise<void> {
    const req = new Request([data], bBoradcast, 'SetSender_InputVedioSource');
    req.destination = addr;
    req.address = AddressMapping.Sender_InputVedioSourceAddr;
    await this.connection.send(req);
  }
  // #9988
  async ReadSender_VideoInputSource(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Sender_VideoInputSourceOccupancy,
      'ReadSender_VideoInputSource',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_VideoInputSourceAddr;
    return (await this.connection.send(req)).data;
  }
  // #10008
  async SetSender_VideoInputSource(
    addr: number,
    bBoradcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.Sender_VideoInputSourceOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBoradcast, 'SetSender_VideoInputSource');
    req.destination = addr;
    req.address = AddressMapping.Sender_VideoInputSourceAddr;
    await this.connection.send(req);
  }
  // #10017
  async ReadSender_VideoRealDvi(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Sender_VideoRealDviAddrOccupancy,
      'ReadSender_VideoRealDvi',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_VideoRealDviAddr;
    return (await this.connection.send(req)).data;
  }
  // #10037
  async ReadSender_EnableSyncAndTotalData(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Sender_EnableSyncAndTotalDataOccupancy,
      'ReadSender_EnableSyncAndTotalData',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_EnableSyncAndTotalDataAddr;
    return (await this.connection.send(req)).data;
  }
  // #10057
  async SetSender_TopuUpdateParams(
    addr: number,
    bBoradcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.Sender_TopoEndCmdAddrOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBoradcast, 'SetSender_TopuUpdateParams');
    req.destination = addr;
    req.address = AddressMapping.Sender_TopoEndCmdAddraAddr;
    await this.connection.send(req);
  }
  // #10066
  async SetSender_EnableSyncAndTotalData(
    addr: number,
    bBoradcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.Sender_EnableSyncAndTotalDataOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBoradcast, 'SetSender_EnableSyncAndTotalData');
    req.destination = addr;
    req.address = AddressMapping.Sender_EnableSyncAndTotalDataAddr;
    await this.connection.send(req);
  }
  // #10075
  async SetSoftToHWHeartbeatTime(
    addr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBroadcast, 'SetSoftToHWHeartbeatTime');
    req.destination = addr;
    req.address = 33554495;
    await this.connection.send(req);
  }
  // #10084
  async ReadSender_HardWareBackupInfos(addr: number, dataLength: number): Promise<Buffer> {
    const req = new Request(dataLength, 'ReadSender_HardWareBackupInfos');
    req.destination = addr;
    req.address = AddressMapping.Sender_HardWareBackupInfoAddr;
    return (await this.connection.send(req)).data;
  }
  // #10104
  async SetSender_HardWareBackupInfos(
    addr: number,
    bBoradcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBoradcast, 'SetSender_HardWareBackupInfos');
    req.destination = addr;
    req.address = AddressMapping.Sender_HardWareBackupInfoAddr;
    await this.connection.send(req);
  }
  // #10113
  async ReadSender_ScreenAdjustBrightFlag(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.BrightnessSyncAdjustFlagOccupancy,
      'ReadSender_ScreenAdjustBrightFlag',
    );
    req.destination = addr;
    req.address = AddressMapping.BrightnessSyncAdjustFlagAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #10137
  async SetSender_ScreenAdjustBrightCommand(
    addr: number,
    bBoradcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBoradcast, 'SetSender_ScreenAdjustBrightCommand');
    req.destination = addr;
    req.address = AddressMapping.Sender_ScreenAdjustBrightAddr;
    await this.connection.send(req);
  }
  // #10146
  async Read_EquipmentIP(addr: number): Promise<Buffer> {
    const req = new Request(AddressMapping.Sender_VideoEquipmentIPOccupancy, 'Read_EquipmentIP');
    req.destination = addr;
    req.address = AddressMapping.Sender_VideoEquipmentIPAddr;
    return (await this.connection.send(req)).data;
  }
  // #10155
  async Set_EquipmentIP(addr: number, bBoradcast: boolean, data: number[] | Buffer): Promise<void> {
    const req = new Request(data, bBoradcast, 'Set_EquipmentIP');
    req.destination = addr;
    req.address = AddressMapping.Sender_VideoEquipmentIPAddr;
    await this.connection.send(req);
  }
  // #10175
  async Read_VideoSourceState(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Sender_VideoSourceStateOccupancy,
      'Read_VideoSourceState',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_VideoSourceStateAddr;
    return (await this.connection.send(req)).data;
  }
  // #10195
  async ReadSender_HWScreenDisplayFlag(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.Sender_HWScreenDisplayFlagOccupancy,
      'ReadSender_HWScreenDisplayFlag',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_HWScreenDisplayBaseAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #10204
  async WriteSender_HWScreenDisplayInfo(
    addr: number,
    bBoradcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBoradcast, 'WriteSender_HWScreenDisplayInfo');
    req.destination = addr;
    req.address = AddressMapping.Sender_HWScreenDisplayBaseAddr;
    await this.connection.send(req);
  }
  // #10213
  async WriteSender_HWScreenDisplayInfoYXP(
    addr: number,
    bBoradcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBoradcast, 'WriteSender_HWScreenDisplayInfoYXP');
    req.destination = addr;
    req.address = AddressMapping.Sender_HWScreenDisplayYXPParamAddr;
    await this.connection.send(req);
  }
  // #10222
  async WriteSender_HWScreenDisplayParamEnable(
    addr: number,
    bBoradcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBoradcast, 'WriteSender_HWScreenDisplayParamEnable');
    req.destination = addr;
    req.address = AddressMapping.Sender_HWScreenDisplayParamEnableAddr;
    await this.connection.send(req);
  }
  // #10231
  async WriteSender_HWScreenDisplayDataParam(
    addr: number,
    bBoradcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBoradcast, 'WriteSender_HWScreenDisplayDataParam');
    req.destination = addr;
    req.address = AddressMapping.Sender_HWScreenDisplayDataParamAddr;
    await this.connection.send(req);
  }
  // #10240
  async WriteSender_HWScreenDisplayYXPDataValue(
    addr: number,
    bBoradcast: boolean,
    data: number[] | Buffer,
    sendAddr: number,
  ): Promise<void> {
    const req = new Request(data, bBoradcast, 'WriteSender_HWScreenDisplayYXPDataValue');
    req.destination = addr;
    req.address = sendAddr;
    await this.connection.send(req);
  }
  // #10249
  async WriteSender_HWScreenData(
    addr: number,
    bBoradcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBoradcast, 'WriteSender_HWScreenData');
    req.destination = addr;
    req.address = AddressMapping.Sender_HWScreenDisplayDataAddr;
    await this.connection.send(req);
  }
  // #10258
  async ReadMasterOrSlaveState(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.MasterOrSlaveDeviceStateOccupancy,
      'ReadMasterOrSlaveState',
    );
    req.destination = addr;
    req.address = AddressMapping.MasterOrSlaveDeviceStateAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #10267
  async ReadSenderCPUIdData(addr: number): Promise<Buffer> {
    const req = new Request(12, 'ReadSenderCPUIdData');
    req.destination = addr;
    req.address = 32;
    return (await this.connection.send(req)).data;
  }
  // #10276
  async ReadSenderDVIStatus(addr: number): Promise<number> {
    const req = new Request(1, 'ReadSenderDVIStatus');
    req.destination = addr;
    req.address = 33554455;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #10285
  async SetMasterOrSlaveState(addr: number, stateType: DeviceStateTypesEnum): Promise<void> {
    let data: Buffer | null;
    data = (($stateType1: DeviceStateTypesEnum) => {
      let $data1: Buffer | null;
      $data1 = null;
      switch ($stateType1) {
        case DeviceStateTypesEnum.Device_Master:
          $data1 = Buffer.from([90]);
          break;
        case DeviceStateTypesEnum.Device_Slave:
          $data1 = Buffer.from([165]);
          break;
        case DeviceStateTypesEnum.Other:
          $data1 = Buffer.from([255]);
          break;
      }
      if ($data1 === null) throw new RangeError('Invalid GetCommond argument');
      return $data1;
    })(stateType);
    let num: number = (AddressMapping.MasterOrSlaveDeviceStateAddr >>> 16) & 65535;
    let num2: number = AddressMapping.MasterOrSlaveDeviceStateAddr & 65535;
    if (data.length !== AddressMapping.MasterOrSlaveDeviceStateOccupancy)
      throw new RangeError('Invalid payload length');
    const req = new Request(data, false, 'SetMasterOrSlaveState');
    req.destination = addr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #10369
  async SetSender_AllFileLength(addr: number, bBroadcast: boolean, fileLen: number): Promise<void> {
    let num: number = (AddressMapping.Sender_AllFileProgramLengthAddr >>> 16) & 65535;
    let num2: number = AddressMapping.Sender_AllFileProgramLengthAddr & 65535;
    let array: Buffer | null = Buffer.alloc(4);
    for (let i = 0; i < 4; i++) {
      array.writeUInt8((fileLen >>> (Math.imul(i, 8) | 0)) & 255 & 255, i);
    }
    const req = new Request(array, bBroadcast, 'SetSender_AllFileLength');
    req.destination = addr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #10383
  async SetSender_CurSendFileLength(
    addr: number,
    bBroadcast: boolean,
    fileLen: number,
  ): Promise<void> {
    let num: number = (AddressMapping.Sender_CurFileProgramLengthAddr >>> 16) & 65535;
    let num2: number = AddressMapping.Sender_CurFileProgramLengthAddr & 65535;
    let array: Buffer | null = Buffer.alloc(4);
    for (let i = 0; i < 4; i++) {
      array.writeUInt8((fileLen >>> (Math.imul(i, 8) | 0)) & 255 & 255, i);
    }
    const req = new Request(array, bBroadcast, 'SetSender_CurSendFileLength');
    req.destination = addr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #10397
  async SetSender5C_FPGA(
    addr: number,
    bBroadcast: boolean,
    curPackIndex: number,
    max_OnePackLen: number,
    fileBytes: number[] | Buffer,
  ): Promise<void> {
    let array: Buffer | null;
    let num: number = Math.imul(curPackIndex, max_OnePackLen) | 0;
    if (num >= fileBytes.length) {
      throw new RangeError('Invalid request arguments');
    }
    let num2: number = (AddressMapping.Sender_FPGAProgramLengthFirstAddr + num) >>> 0;
    let num3: number = (num2 >>> 16) & 65535;
    let num4: number = num2 & 65535;
    if (num >= fileBytes.length) {
      throw new RangeError('Invalid request arguments');
    }
    if (((num + max_OnePackLen) | 0) <= fileBytes.length) {
      array = Buffer.alloc(max_OnePackLen);
      setterPayload.copy(fileBytes, num, array, 0, max_OnePackLen);
    } else {
      array = Buffer.alloc((fileBytes.length - num) | 0);
      setterPayload.copy(fileBytes, num, array, 0, array.length);
    }
    const req = new Request(array, bBroadcast, 'SetSender5C_FPGA');
    req.destination = addr;
    req.address = num3 * 65536 + num4;
    await this.connection.send(req);
  }
  // #10427
  async SetSender4C_FPGA(
    addr: number,
    bBroadcast: boolean,
    curPackIndex: number,
    max_OnePackLen: number,
    fileBytes: number[] | Buffer,
  ): Promise<void> {
    let array: Buffer | null;
    let num: number = Math.imul(curPackIndex, max_OnePackLen) | 0;
    if (num >= fileBytes.length) {
      throw new RangeError('Invalid request arguments');
    }
    let num2: number = (AddressMapping.Sender_FPGAProgramLengthSecondAddr + num) >>> 0;
    let num3: number = (num2 >>> 16) & 65535;
    let num4: number = num2 & 65535;
    if (((num + max_OnePackLen) | 0) <= fileBytes.length) {
      array = Buffer.alloc(max_OnePackLen);
      setterPayload.copy(fileBytes, num, array, 0, max_OnePackLen);
    } else {
      array = Buffer.alloc((fileBytes.length - num) | 0);
      setterPayload.copy(fileBytes, num, array, 0, array.length);
    }
    const req = new Request(array, bBroadcast, 'SetSender4C_FPGA');
    req.destination = addr;
    req.address = num3 * 65536 + num4;
    await this.connection.send(req);
  }
  // #10453
  async SetSender8028_FPGA(
    addr: number,
    bBroadcast: boolean,
    curPackIndex: number,
    max_OnePackLen: number,
    fileBytes: number[] | Buffer,
  ): Promise<void> {
    let array: Buffer | null;
    let num: number = Math.imul(curPackIndex, max_OnePackLen) | 0;
    if (num >= fileBytes.length) {
      throw new RangeError('Invalid request arguments');
    }
    let num2: number = (AddressMapping.Sender_FPGAProgramLengthThirdAddr + num) >>> 0;
    let num3: number = (num2 >>> 16) & 65535;
    let num4: number = num2 & 65535;
    if (((num + max_OnePackLen) | 0) <= fileBytes.length) {
      array = Buffer.alloc(max_OnePackLen);
      setterPayload.copy(fileBytes, num, array, 0, max_OnePackLen);
    } else {
      array = Buffer.alloc((fileBytes.length - num) | 0);
      setterPayload.copy(fileBytes, num, array, 0, array.length);
    }
    const req = new Request(array, bBroadcast, 'SetSender8028_FPGA');
    req.destination = addr;
    req.address = num3 * 65536 + num4;
    await this.connection.send(req);
  }
  // #10479
  async SetSender207_Mcu(
    addr: number,
    bBroadcast: boolean,
    curPackIndex: number,
    max_OnePackLen: number,
    fileBytes: number[] | Buffer,
  ): Promise<void> {
    let array: Buffer | null;
    let num: number = Math.imul(curPackIndex, max_OnePackLen) | 0;
    if (num >= fileBytes.length) {
      throw new RangeError('Invalid request arguments');
    }
    let num2: number = (AddressMapping.Sender_MCUrogramLengthAddr + num) >>> 0;
    let num3: number = (num2 >>> 16) & 65535;
    let num4: number = num2 & 65535;
    if (((num + max_OnePackLen) | 0) <= fileBytes.length) {
      array = Buffer.alloc(max_OnePackLen);
      setterPayload.copy(fileBytes, num, array, 0, max_OnePackLen);
    } else {
      array = Buffer.alloc((fileBytes.length - num) | 0);
      setterPayload.copy(fileBytes, num, array, 0, array.length);
    }
    const req = new Request(array, bBroadcast, 'SetSender207_Mcu');
    req.destination = addr;
    req.address = num3 * 65536 + num4;
    await this.connection.send(req);
  }
  // #10505
  async SetSender_ImageFileData(
    addr: number,
    bBroadcast: boolean,
    curPackIndex: number,
    max_OnePackLen: number,
    fileBytes: number[] | Buffer,
  ): Promise<void> {
    let array: Buffer | null;
    let num: number = Math.imul(curPackIndex, max_OnePackLen) | 0;
    if (num >= fileBytes.length) {
      throw new RangeError('Invalid request arguments');
    }
    let num2: number = (AddressMapping.Sender_ImageProgramFileAddr + num) >>> 0;
    let num3: number = (num2 >>> 16) & 65535;
    let num4: number = num2 & 65535;
    if (((num + max_OnePackLen) | 0) <= fileBytes.length) {
      array = Buffer.alloc(max_OnePackLen);
      setterPayload.copy(fileBytes, num, array, 0, max_OnePackLen);
    } else {
      array = Buffer.alloc((fileBytes.length - num) | 0);
      setterPayload.copy(fileBytes, num, array, 0, array.length);
    }
    const req = new Request(array, bBroadcast, 'SetSender_ImageFileData');
    req.destination = addr;
    req.address = num3 * 65536 + num4;
    await this.connection.send(req);
  }
  // #10531
  async SetSender_WordStockFileData(
    addr: number,
    bBroadcast: boolean,
    curPackIndex: number,
    max_OnePackLen: number,
    fileBytes: number[] | Buffer,
  ): Promise<void> {
    let array: Buffer | null;
    let num: number = Math.imul(curPackIndex, max_OnePackLen) | 0;
    if (num >= fileBytes.length) {
      throw new RangeError('Invalid request arguments');
    }
    let num2: number = (AddressMapping.Sender_WordStockProgramFileAddr + num) >>> 0;
    let num3: number = (num2 >>> 16) & 65535;
    let num4: number = num2 & 65535;
    if (((num + max_OnePackLen) | 0) <= fileBytes.length) {
      array = Buffer.alloc(max_OnePackLen);
      setterPayload.copy(fileBytes, num, array, 0, max_OnePackLen);
    } else {
      array = Buffer.alloc((fileBytes.length - num) | 0);
      setterPayload.copy(fileBytes, num, array, 0, array.length);
    }
    const req = new Request(array, bBroadcast, 'SetSender_WordStockFileData');
    req.destination = addr;
    req.address = num3 * 65536 + num4;
    await this.connection.send(req);
  }
  // #10557
  async SetSender_WebpageFileData(
    addr: number,
    bBroadcast: boolean,
    curPackIndex: number,
    max_OnePackLen: number,
    fileBytes: number[] | Buffer,
  ): Promise<void> {
    let array: Buffer | null;
    let num: number = Math.imul(curPackIndex, max_OnePackLen) | 0;
    if (num >= fileBytes.length) {
      throw new RangeError('Invalid request arguments');
    }
    let num2: number = (AddressMapping.Sender_WebProgramFileAddr + num) >>> 0;
    let num3: number = (num2 >>> 16) & 65535;
    let num4: number = num2 & 65535;
    if (((num + max_OnePackLen) | 0) <= fileBytes.length) {
      array = Buffer.alloc(max_OnePackLen);
      setterPayload.copy(fileBytes, num, array, 0, max_OnePackLen);
    } else {
      array = Buffer.alloc((fileBytes.length - num) | 0);
      setterPayload.copy(fileBytes, num, array, 0, array.length);
    }
    const req = new Request(array, bBroadcast, 'SetSender_WebpageFileData');
    req.destination = addr;
    req.address = num3 * 65536 + num4;
    await this.connection.send(req);
  }
  // #10583
  async ReadSender_ImageProgramEdition(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.Sender_ImageProgramEditionOccupancy,
      'ReadSender_ImageProgramEdition',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_ImageProgramEditionAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #10592
  async ReadSender_ImageProgramTailEdition(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.Sender_ImageProgramTailEditionOccupancy,
      'ReadSender_ImageProgramTailEdition',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_ImageProgramTailEditAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #10601
  async ReadSender_WebProgramEdition(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.Sender_WebProgramEditionOccupancy,
      'ReadSender_WebProgramEdition',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_WebProgramEditAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #10610
  async ReadSender_WebProgramTailEdition(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.Sender_WebProgramTailEditionOccupancy,
      'ReadSender_WebProgramTailEdition',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_WebProgramTailEditAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #10619
  async ReadSender_WordStockProgramEdition(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.Sender_WordStockProgramEditionOccupancy,
      'ReadSender_WordStockProgramEdition',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_WordStockProgramEditAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #10628
  async ReadSender_WordStockProgramTailEdition(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.Sender_WordStockProgramTailEditionOccupancy,
      'ReadSender_WordStockProgramTailEdition',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_WordStockProgramTailEditAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #10637
  async ReadSender_V900IsInBoot(addr: number): Promise<number> {
    const req = new Request(AddressMapping.Sender_V900IsInBootOccupancy, 'ReadSender_V900IsInBoot');
    req.destination = addr;
    req.address = AddressMapping.Sender_V900IsInBootAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #10657
  async WriteSourceBackupInfo(
    addr: number,
    bBroadcast: boolean,
    isEnable: boolean,
    groupSwapInfo: number[] | Buffer,
  ): Promise<void> {
    let num: number = (groupSwapInfo.length + 16) | 0;
    let array: Buffer | null = Buffer.alloc(num);
    if (isEnable) {
      array.writeUInt8(91 & 255, 0);
    } else {
      array.writeUInt8(0 & 255, 0);
    }
    array.writeUInt8(3 & 255, 1);
    setterPayload.copy(groupSwapInfo, 0, array, 16, groupSwapInfo.length);
    let num2: number = (AddressMapping.SourceBackupAddr >>> 16) & 65535;
    let num3: number = AddressMapping.SourceBackupAddr & 65535;
    if (array.length !== num) throw new RangeError('Invalid payload length');
    const req = new Request(array, bBroadcast, 'WriteSourceBackupInfo');
    req.destination = addr;
    req.address = num2 * 65536 + num3;
    await this.connection.send(req);
  }
  // #10678
  async WriteSourceBackupInfoNew(
    addr: number,
    bBroadcast: boolean,
    isEnable: boolean,
    groupSwapInfo: number[] | Buffer,
  ): Promise<void> {
    let num: number = (groupSwapInfo.length + 16) | 0;
    let array: Buffer | null = Buffer.alloc(num);
    if (isEnable) {
      array.writeUInt8(91 & 255, 0);
    } else {
      array.writeUInt8(0 & 255, 0);
    }
    array.writeUInt8(setterPayload.parseHexAsDecimalByte((groupSwapInfo.length / 4) | 0) & 255, 1);
    setterPayload.copy(groupSwapInfo, 0, array, 16, groupSwapInfo.length);
    let num2: number = (AddressMapping.SourceBackupAddr >>> 16) & 65535;
    let num3: number = AddressMapping.SourceBackupAddr & 65535;
    if (array.length !== num) throw new RangeError('Invalid payload length');
    const req = new Request(array, bBroadcast, 'WriteSourceBackupInfoNew');
    req.destination = addr;
    req.address = num2 * 65536 + num3;
    await this.connection.send(req);
  }
  // #10739
  async ReadSourceBackupInfo(addr: number, readLength: number): Promise<Buffer> {
    const req = new Request(readLength, 'ReadSourceBackupInfo');
    req.destination = addr;
    req.address = AddressMapping.SourceBackupAddr;
    return (await this.connection.send(req)).data;
  }
  // #10748
  async ReadDeviceTable(addr: number, readLen: number): Promise<Buffer> {
    const req = new Request(readLen, 'ReadDeviceTable');
    req.destination = addr;
    req.address = AddressMapping.DeviceTableAddr;
    return (await this.connection.send(req)).data;
  }
  // #10757
  async ReadSupportDeviceTableTag(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.SupportDeviceTableOccupancy,
      'ReadSupportDeviceTableTag',
    );
    req.destination = addr;
    req.address = AddressMapping.SupportDeviceTableAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #10766
  async ReadDeviceExtendType(addr: number): Promise<number> {
    const req = new Request(AddressMapping.DeviceExtendTypeOccupancy, 'ReadDeviceExtendType');
    req.destination = addr;
    req.address = AddressMapping.DeviceExtendTypeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #10775
  async ReadSenderPararms(addr: number): Promise<Buffer> {
    const req = new Request(AddressMapping.Sender_AllDataSpaceOccupancy, 'ReadSenderPararms');
    req.destination = addr;
    req.address = AddressMapping.Sender_AllDataAddr;
    return (await this.connection.send(req)).data;
  }
  // #10795
  async ReadBlackScreenSleepParam(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.Sender_BlackScreenSleepLength,
      'ReadBlackScreenSleepParam',
    );
    req.destination = addr;
    req.address = AddressMapping.Sender_BlackScreenSleepAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #10804
  async SetBlackScreenSleepParam(
    addr: number,
    bBoradcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBoradcast, 'SetBlackScreenSleepParam');
    req.destination = addr;
    req.address = AddressMapping.Sender_BlackScreenSleepAddr;
    await this.connection.send(req);
  }
  // #10813
  async ReadToneValue(addr: number): Promise<number> {
    const req = new Request(AddressMapping.SenderToneResultOccupancy, 'ReadToneValue');
    req.destination = addr;
    req.address = AddressMapping.SenderToneResultddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #10834
  async SetToneValue(addr: number, bBroadcast: boolean, dht: number): Promise<void> {
    const $data = encodeUIntLE(dht, AddressMapping.SenderToneResultOccupancy);
    const req = new Request($data, bBroadcast, 'SetToneValue');
    req.destination = addr;
    req.address = AddressMapping.SenderToneResultddr;
    await this.connection.send(req);
  }
  // #10845
  async ReadSaturationValue(addr: number): Promise<number> {
    const req = new Request(AddressMapping.SenderSaturationResultOccupancy, 'ReadSaturationValue');
    req.destination = addr;
    req.address = AddressMapping.SenderSaturationResultAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #10865
  async SetSaturationValue(addr: number, bBroadcast: boolean, dht: number): Promise<void> {
    const $data = encodeUIntLE(dht, AddressMapping.SenderSaturationResultOccupancy);
    const req = new Request($data, bBroadcast, 'SetSaturationValue');
    req.destination = addr;
    req.address = AddressMapping.SenderSaturationResultAddr;
    await this.connection.send(req);
  }
  // #10876
  async ReadContrastValue(addr: number): Promise<number> {
    const req = new Request(AddressMapping.SenderContrastResultOccupancy, 'ReadContrastValue');
    req.destination = addr;
    req.address = AddressMapping.SenderContrastResultAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #10896
  async SetContrastValue(addr: number, bBroadcast: boolean, dht: number): Promise<void> {
    const $data = encodeUIntLE(dht, AddressMapping.SenderContrastResultOccupancy);
    const req = new Request($data, bBroadcast, 'SetContrastValue');
    req.destination = addr;
    req.address = AddressMapping.SenderContrastResultAddr;
    await this.connection.send(req);
  }
  // #10907
  async GetDeviceLevel(addr: number): Promise<number> {
    const req = new Request(AddressMapping.SenderContrastResultOccupancy, 'GetDeviceLevel');
    req.destination = addr;
    req.address = AddressMapping.SenderLevelAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #10916
  async ReadBlankingTime5253Value(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.BlankingTime5253Occupancy, 'ReadBlankingTime5253Value');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.BlankingTime5253Addr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #10938
  async SetBlankingTime5253Value(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    BlankingTime5253Value: number[] | Buffer,
  ): Promise<void> {
    if (BlankingTime5253Value.length !== AddressMapping.BlankingTime5253Occupancy)
      throw new TypeError(`Invalid buffer size: ${BlankingTime5253Value.length}`);
    const req = new Request(BlankingTime5253Value, bBroadcast, 'SetBlankingTime5253Value');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.BlankingTime5253Addr;
    await this.connection.send(req);
  }
  // #10947
  async ReadLowAshCompensationOne5253Value(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.LowAshCompensationOne5253Occupancy,
      'ReadLowAshCompensationOne5253Value',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.LowAshCompensationOne5253Addr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #10967
  async SetLowAshCompensationOne5253Value(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    LowAshCompensationOne5253Value: number,
  ): Promise<void> {
    const req = new Request(
      [LowAshCompensationOne5253Value],
      bBroadcast,
      'SetLowAshCompensationOne5253Value',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.LowAshCompensationOne5253Addr;
    await this.connection.send(req);
  }
  // #10978
  async ReadLowAshCompensationTwo5253Value(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.LowAshCompensationTwo5253Occupancy,
      'ReadLowAshCompensationTwo5253Value',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.LowAshCompensationTwo5253Addr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #10998
  async SetLowAshCompensationTwo5253Value(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    LowAshCompensationTwo5253Value: number,
  ): Promise<void> {
    const req = new Request(
      [LowAshCompensationTwo5253Value],
      bBroadcast,
      'SetLowAshCompensationTwo5253Value',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.LowAshCompensationTwo5253Addr;
    await this.connection.send(req);
  }
  // #11009
  async SetConfigRegisterWrite7(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.WriteConfigRegisterOccupancy7)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'SetConfigRegisterWrite7');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ConfigRegisterWriteAddr7;
    await this.connection.send(req);
  }
  // #11018
  async ReadDeltaTValue(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.DeltaTOccupancy, 'ReadDeltaTValue');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DeltaTAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #11038
  async SetDeltaTValue(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    deltaT: number,
  ): Promise<void> {
    const req = new Request([deltaT], bBroadcast, 'SetDeltaTValue');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DeltaTAddr;
    await this.connection.send(req);
  }
  // #11049
  async ReadDHTValue(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.DHTOccupancy, 'ReadDHTValue');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DHTAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #11069
  async SetDHTValue(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    dht: number,
  ): Promise<void> {
    const req = new Request([dht], bBroadcast, 'SetDHTValue');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DHTAddr;
    await this.connection.send(req);
  }
  // #11080
  async WriteSUM2033GammaSwitchState(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    mutiChipRamA: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(mutiChipRamA, bBroadcast, 'WriteSUM2033GammaSwitchState');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SUM2033WriteGammaSwitchStateAddr;
    await this.connection.send(req);
  }
  // #11104
  async ReadSUM2033GammaSwitchState(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    readLength: number,
  ): Promise<Buffer> {
    const req = new Request(readLength, 'ReadSUM2033GammaSwitchState');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SUM2033WriteGammaSwitchStateAddr;
    return (await this.connection.send(req)).data;
  }
  // #11113
  async SetMBI5252ChannelState(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    mutiChipRamA: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(mutiChipRamA, bBroadcast, 'SetMBI5252ChannelState');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.MBI5252SetChannelStateAddr;
    await this.connection.send(req);
  }
  // #11124
  async SetMBI5252AutoResetState(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    mutiChipRamA: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(mutiChipRamA, bBroadcast, 'SetMBI5252AutoResetState');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.MBI5252SetResetStateAddr;
    await this.connection.send(req);
  }
  // #11135
  async SetMBI5252ManualReset(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
  ): Promise<void> {
    const req = new Request([1], bBroadcast, 'SetMBI5252ManualReset');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.MBI5252SetManualResetAddr;
    await this.connection.send(req);
  }
  // #11146
  async SetMBI5252AutoReset(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    mutiChipRamA: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(mutiChipRamA, bBroadcast, 'SetMBI5252AutoReset');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.MBI5252SetAutoResetAddr;
    await this.connection.send(req);
  }
  // #11157
  async SetMBI5252AutoResetTime(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    mutiChipRamA: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(mutiChipRamA, bBroadcast, 'SetMBI5252AutoResetTime');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.MBI5252SetAutoResetTimeAddr;
    await this.connection.send(req);
  }
  // #11168
  async ReadMBI5252AutoResetTime(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.MBI5252SetAutoResetTimeOccupancy,
      'ReadMBI5252AutoResetTime',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.MBI5252SetAutoResetTimeAddr;
    return (await this.connection.send(req)).data;
  }
  // #11190
  async ReadScannerMouldeState(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    readLength: number,
  ): Promise<Buffer> {
    const req = new Request(readLength, 'ReadScannerMouldeState');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SUM6060ReadMouldeStateAddr;
    return (await this.connection.send(req)).data;
  }
  // #11212
  async WriteScannerMouldeState(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    mutiChipRamA: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(mutiChipRamA, bBroadcast, 'WriteScannerMouldeState');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SUM6060WriteMouldeStateAddr;
    await this.connection.send(req);
  }
  // #11223
  async ReadScannerRT5958TinyAfterglow(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    readLength: number,
  ): Promise<Buffer> {
    const req = new Request(readLength, 'ReadScannerRT5958TinyAfterglow');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ReadRT5958TinyAfterglowAddr;
    return (await this.connection.send(req)).data;
  }
  // #11245
  async WriteScannerRT5958TinyAfterglow(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    mutiChipRamA: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(mutiChipRamA, bBroadcast, 'WriteScannerRT5958TinyAfterglow');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ReadRT5958TinyAfterglowAddr;
    await this.connection.send(req);
  }
  // #11256
  async ReadScannerRT5958TinyLineFeed(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    readLength: number,
  ): Promise<Buffer> {
    const req = new Request(readLength, 'ReadScannerRT5958TinyLineFeed');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ReadRT5958TinyLineFeedAddr;
    return (await this.connection.send(req)).data;
  }
  // #11278
  async WriteScannerRT5958TinyLineFeed(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    mutiChipRamA: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(mutiChipRamA, bBroadcast, 'WriteScannerRT5958TinyLineFeed');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ReadRT5958TinyLineFeedAddr;
    await this.connection.send(req);
  }
  // #11289
  async ReadScanCardModle(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.ScanCardModleOccupancy, 'ReadScanCardModle');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScanCardModleAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #11309
  async ReadA4ScanCardModle(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.A4ScanCardModleOccupancy, 'ReadA4ScanCardModle');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.A4ScanCardModleAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #11318
  async ReadScanCardGoldenFPGAProgramVerion(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.ScanCardGoldenFPGAProgramVerionOccupancy,
      'ReadScanCardGoldenFPGAProgramVerion',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScanCardGoldenFPGAProgramVerionAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #11338
  async SetRealPhysicalGroup(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    realPhysical: number,
  ): Promise<void> {
    const req = new Request([realPhysical], bBroadcast, 'SetRealPhysicalGroup');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.RealPhysicalGroupNumAddr;
    await this.connection.send(req);
  }
  // #11348
  async SetIrregularCabinetRealGroup(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBroadcast, 'SetIrregularCabinetRealGroup');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.IrRegular_RealPhysicalGroupsAddr;
    await this.connection.send(req);
  }
  // #11357
  async ReadIrregularCabinetRealGroup(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    dataLength: number,
  ): Promise<Buffer> {
    const req = new Request(dataLength, 'ReadIrregularCabinetRealGroup');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.IrRegular_RealPhysicalGroupsAddr;
    return (await this.connection.send(req)).data;
  }
  // #11366
  async SetIrregularCabinetDataGroupOutputInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBroadcast, 'SetIrregularCabinetDataGroupOutputInfo');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.IrRegular_DataGroupOutputInfoAddr;
    await this.connection.send(req);
  }
  // #11375
  async ReadIrregularCabinetDataGroupOutputInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    dataLength: number,
  ): Promise<Buffer> {
    const req = new Request(dataLength, 'ReadIrregularCabinetDataGroupOutputInfo');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.IrRegular_DataGroupOutputInfoAddr;
    return (await this.connection.send(req)).data;
  }
  // #11384
  async SetIrregularCabinetDataGroupOutputInfoNew(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBroadcast, 'SetIrregularCabinetDataGroupOutputInfoNew');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.IrRegular_DataGroupOutputInfoAddrNew;
    await this.connection.send(req);
  }
  // #11393
  async SetCabinetData64GroupOutputInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBroadcast, 'SetCabinetData64GroupOutputInfo');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Data64GroupOutputInfoAddr;
    await this.connection.send(req);
  }
  // #11402
  async SetRemoveChipChannelData(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBroadcast, 'SetRemoveChipChannelData');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Module_RemoveChipChannelAddr;
    await this.connection.send(req);
  }
  // #11411
  async ReadRemoveChipChannelData(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    dataLength: number,
  ): Promise<Buffer> {
    const req = new Request(dataLength, 'ReadRemoveChipChannelData');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Module_RemoveChipChannelAddr;
    return (await this.connection.send(req)).data;
  }
  // #11420
  async SetScannerDehumidPara(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.DehumidParaAddrOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'SetScannerDehumidPara');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DehumidParaAddr;
    await this.connection.send(req);
  }
  // #11429
  async ReadScannerDehumidPara(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.DehumidParaAddrOccupancy, 'ReadScannerDehumidPara');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DehumidParaAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #11438
  async SetDehumidAdjustTime(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.DehumidAdjustTimeOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'SetDehumidAdjustTime');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DehumidAdjustTimeAddr;
    await this.connection.send(req);
  }
  // #11447
  async ReadDehumidAdjustTime(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.DehumidAdjustTimeOccupancy, 'ReadDehumidAdjustTime');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DehumidAdjustTimeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #11456
  async SetScreenEncrypt(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    screenEncrypt: number,
  ): Promise<void> {
    const $data = encodeUIntLE(screenEncrypt, AddressMapping.ScreenEncryptOccupancy);
    const req = new Request($data, bBroadcast, 'SetScreenEncrypt');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScreenEncryptAddr;
    await this.connection.send(req);
  }
  // #11466
  async SetScreenDecrypt(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    screenDecrypt: number,
  ): Promise<void> {
    const $data = encodeUIntLE(screenDecrypt, AddressMapping.ScreenDecryptOccupancy);
    const req = new Request($data, bBroadcast, 'SetScreenDecrypt');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScreenDecryptAddr;
    await this.connection.send(req);
  }
  // #11476
  async SetCoefficientStore2SpiFlash(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    coefficientStore2SpiFlash: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      coefficientStore2SpiFlash,
      AddressMapping.CoefficientStore2SpiFlashOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetCoefficientStore2SpiFlash');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.CoefficientStore2SpiFlashAddr;
    await this.connection.send(req);
  }
  // #11487
  async SaveBrightDarkLineFixCoefsToFlash(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    coefficientStore2SpiFlash: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      coefficientStore2SpiFlash,
      AddressMapping.CoefficientStore2SpiFlashOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SaveBrightDarkLineFixCoefsToFlash');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.CoefficientStore2SpiFlashAddr;
    await this.connection.send(req);
  }
  // #11498
  async RecoveryCoefficientStore2SpiFlash(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    coefficientStore2SpiFlash: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      coefficientStore2SpiFlash,
      AddressMapping.CoefficientStore2SpiFlashOccupancy,
    );
    const req = new Request($data, bBroadcast, 'RecoveryCoefficientStore2SpiFlash');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.RecoveryCoefficientStore2SpiFlashAddr;
    await this.connection.send(req);
  }
  // #11509
  async SetCoefficientStore2IIcFlash(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    coefficientStore2IIcFlash: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      coefficientStore2IIcFlash,
      AddressMapping.CoefficientStore2IIcFlashOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetCoefficientStore2IIcFlash');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.CoefficientStore2IIcFlashAddr;
    await this.connection.send(req);
  }
  // #11520
  async SetCoefficientReloadFromSpiFlash(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    coefficientReloadFromSpiFlash: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      coefficientReloadFromSpiFlash,
      AddressMapping.CoefficientReloadFromSpiFlashOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetCoefficientReloadFromSpiFlash');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.CoefficientReloadFromSpiFlashAddr;
    await this.connection.send(req);
  }
  // #11531
  async SetCheckModuleFlashCmd(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    checkModuleFlashCmd: number,
  ): Promise<void> {
    const $data = encodeUIntLE(checkModuleFlashCmd, AddressMapping.CheckModuleFlashCmdOccupancy);
    const req = new Request($data, bBroadcast, 'SetCheckModuleFlashCmd');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.CheckModuleFlashCmdAddr;
    await this.connection.send(req);
  }
  // #11542
  async ReadCheckModuleFlashResult(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.CheckModuleFlashResultOccupancy,
      'ReadCheckModuleFlashResult',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.CheckModuleFlashResultAddr;
    return (await this.connection.send(req)).data;
  }
  // #11551
  async ReadCheckModuleFlashResult_1(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    readDataLength: number,
  ): Promise<Buffer> {
    const req = new Request(readDataLength, 'ReadCheckModuleFlashResult_1');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address =
      ((AddressMapping.CheckModuleFlashResultAddr >>> 16) & 65535) * 65536 +
      ((AddressMapping.CheckModuleFlashResultAddr + 16) & 65535);
    return (await this.connection.send(req)).data;
  }
  // #11605
  async SetCheckModuleFlashResult(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    checkModuleFlashResultInfo: {
      CorrectionCode: number;
      IsCheckResult: boolean;
    },
  ): Promise<void> {
    let array: Buffer | null = Buffer.from([
      (checkModuleFlashResultInfo.IsCheckResult ? 5 : 0) & 255,
      0,
      0,
      0,
      checkModuleFlashResultInfo.CorrectionCode & 255,
      (checkModuleFlashResultInfo.CorrectionCode >> 8) & 255,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
    ]);
    let num: number = (AddressMapping.CheckModuleFlashResultAddr >>> 16) & 65535;
    let num2: number = AddressMapping.CheckModuleFlashResultAddr & 65535;
    if (array.length !== AddressMapping.CheckModuleFlashResultOccupancy)
      throw new RangeError('Invalid payload length');
    const req = new Request(array, bBroadcast, 'SetCheckModuleFlashResult');
    req.destination = addr;
    req.deviceType = 1 & 255;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #11632
  async SetUpdateCorrectionCoefficientCmd(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    valueFlag: number,
  ): Promise<void> {
    const $data = encodeUIntLE(valueFlag, AddressMapping.UpdateCorrectionCoefficientCmdOccupancy);
    const req = new Request($data, bBroadcast, 'SetUpdateCorrectionCoefficientCmd');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.UpdateCorrectionCoefficientCmdAddr;
    await this.connection.send(req);
  }
  // #11642
  async GetScanerFunctionTable(Sender: number, portAddr: number, Scan: number): Promise<Buffer> {
    const req = new Request(AddressMapping.ScannerFunctionTableOccupancy, 'GetScanerFunctionTable');
    req.destination = Sender;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = Scan;
    req.address = AddressMapping.ScannerFunctionTableAddr;
    return (await this.connection.send(req)).data;
  }
  // #11651
  async GetGrayCoefficientEN(Sender: number, portAddr: number, Scan: number): Promise<number> {
    const req = new Request(AddressMapping.GrayCoefficientENAddrOccupancy, 'GetGrayCoefficientEN');
    req.destination = Sender;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = Scan;
    req.address = AddressMapping.GrayCoefficientENAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #11660
  async SetGrayCoefficientEN(
    Sender: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number,
  ): Promise<void> {
    const req = new Request([data], bBroadcast, 'SetGrayCoefficientEN');
    req.destination = Sender;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GrayCoefficientENAddr;
    await this.connection.send(req);
  }
  // #11669
  async SetMaskOpreation(
    Sender: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBroadcast, 'SetMaskOpreation');
    req.destination = Sender;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.MaskAddr;
    await this.connection.send(req);
  }
  // #11678
  async GetScannerSpiSpeedAdjust(Sender: number, portAddr: number, Scan: number): Promise<number> {
    const req = new Request(
      AddressMapping.ScannerSpiSpeedAdjustOccupancy,
      'GetScannerSpiSpeedAdjust',
    );
    req.destination = Sender;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = Scan;
    req.address = AddressMapping.ScannerSpiSpeedAdjustAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #11687
  async SetScannerSpiSpeedAdjust(
    Sender: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    speed: number[] | Buffer,
  ): Promise<void> {
    if (speed.length !== AddressMapping.ScannerSpiSpeedAdjustOccupancy)
      throw new TypeError(`Invalid buffer size: ${speed.length}`);
    const req = new Request(speed, bBroadcast, 'SetScannerSpiSpeedAdjust');
    req.destination = Sender;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerSpiSpeedAdjustAddr;
    await this.connection.send(req);
  }
  // #11696
  async SetSoftwareCoefficientAccelerateFlag(
    Sender: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    Is3x3: boolean,
  ): Promise<void> {
    const req = new Request(Is3x3 ? [2] : [0], bBroadcast, 'SetSoftwareCoefficientAccelerateFlag');
    req.destination = Sender;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SoftwareCoefficientAccelerateFlag;
    await this.connection.send(req);
  }
  // #11714
  async ModuleOperCmd(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.ModuleOperCmdOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'ModuleOperCmd');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ModuleOperCmdAddr;
    await this.connection.send(req);
  }
  // #11723
  async ReadLightPlankFlashTopology(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.LightPlankFlashTopologyOccupancy,
      'ReadLightPlankFlashTopology',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.LightPlankFlashTopologyAddr;
    return (await this.connection.send(req)).data;
  }
  // #11743
  async SetLightPlankFlashTopology(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    LightPlankFlashTopologyBytes: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(LightPlankFlashTopologyBytes, bBroadcast, 'SetLightPlankFlashTopology');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.LightPlankFlashTopologyAddr;
    await this.connection.send(req);
  }
  // #11752
  async ReadLightPlankFlashTopology1(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.LightPlankFlashTopologyOccupancy1,
      'ReadLightPlankFlashTopology1',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.LightPlankFlashTopologyAddr1;
    return (await this.connection.send(req)).data;
  }
  // #11761
  async SetLightPlankFlashTopology1(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    LightPlankFlashTopologyBytes: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(
      LightPlankFlashTopologyBytes,
      bBroadcast,
      'SetLightPlankFlashTopology1',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.LightPlankFlashTopologyAddr1;
    await this.connection.send(req);
  }
  // #11770
  async SetCoefficientReloadFromIIcFlash(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    coefficientReloadFromIIcFlash: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      coefficientReloadFromIIcFlash,
      AddressMapping.CoefficientReloadFromIIcFlashOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetCoefficientReloadFromIIcFlash');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.CoefficientReloadFromIIcFlashAddr;
    await this.connection.send(req);
  }
  // #11781
  async SetCoefficientInSpiFlashErase(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    coefficientInSpiFlashErase: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      coefficientInSpiFlashErase,
      AddressMapping.CoefficientInSpiFlashEraseOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetCoefficientInSpiFlashErase');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.CoefficientInSpiFlashEraseAddr;
    await this.connection.send(req);
  }
  // #11792
  async SetBrightDarkLineCoefsErase(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    coefficientErase: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      coefficientErase,
      AddressMapping.BrightDarkLineCoefsInSpiFlashEraseOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetBrightDarkLineCoefsErase');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.BrightDarkLineCoefsInSpiFlashEraseAddr;
    await this.connection.send(req);
  }
  // #11803
  async ReadBrightDarkLineFixState(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.BrightDarkLineFixStateOccupancy,
      'ReadBrightDarkLineFixState',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.BrightDarkLineFixStateAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #11812
  async ReadCorrectionState(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.BrightDarkLineFixStateOccupancy, 'ReadCorrectionState');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.CorrectionOnAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #11821
  async SetLowlumCoefficientErase(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    coefficientErase: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(coefficientErase, bBroadcast, 'SetLowlumCoefficientErase');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.CoefficientInIIcFlashEraseAddr;
    await this.connection.send(req);
  }
  // #11830
  async SetCoefficientInIIcFlashErase(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    coefficientInIIcFlashErase: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      coefficientInIIcFlashErase,
      AddressMapping.CoefficientInIIcFlashEraseOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetCoefficientInIIcFlashErase');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.CoefficientInIIcFlashEraseAddr;
    await this.connection.send(req);
  }
  // #11841
  async SetRebootGoldenFPGAProgram(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    rebootGoldenFPGAProgram: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      rebootGoldenFPGAProgram,
      AddressMapping.RebootGoldenFPGAProgramOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetRebootGoldenFPGAProgram');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.RebootGoldenFPGAProgramAddr;
    await this.connection.send(req);
  }
  // #11852
  async SetRebootWorkFPGAProgram(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    rebootWorkFPGAProgram: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      rebootWorkFPGAProgram,
      AddressMapping.RebootWorkFPGAProgramOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetRebootWorkFPGAProgram');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.RebootWorkFPGAProgramAddr;
    await this.connection.send(req);
  }
  // #11863
  async SetFPGAWorkProgramStore(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    FPGAWorkProgramStore: number,
  ): Promise<void> {
    const $data = encodeUIntLE(FPGAWorkProgramStore, AddressMapping.FPGAWorkProgramStoreOccupancy);
    const req = new Request($data, bBroadcast, 'SetFPGAWorkProgramStore');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.FPGAWorkProgramStoreAddr;
    await this.connection.send(req);
  }
  // #11874
  async SetRebootWorkMCUProgram(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    rebootWorkMCUProgram: number,
  ): Promise<void> {
    const $data = encodeUIntLE(rebootWorkMCUProgram, AddressMapping.RebootWorkMCUProgramOccupancy);
    const req = new Request($data, bBroadcast, 'SetRebootWorkMCUProgram');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.RebootWorkMCUProgramAddr;
    await this.connection.send(req);
  }
  // #11885
  async SetMCUWorkProgramStore(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    MCUWorkProgramStore: number,
  ): Promise<void> {
    const $data = encodeUIntLE(MCUWorkProgramStore, AddressMapping.MCUWorkProgramStoreOccupancy);
    const req = new Request($data, bBroadcast, 'SetMCUWorkProgramStore');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.MCUWorkProgramStoreAddr;
    await this.connection.send(req);
  }
  // #11896
  async SetFPGAGoldenProgramStore(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    FPGAGoldenProgramStore: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      FPGAGoldenProgramStore,
      AddressMapping.FPGAGoldenProgramStoreOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetFPGAGoldenProgramStore');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.FPGAGoldenProgramStoreAddr;
    await this.connection.send(req);
  }
  // #11907
  async SetParameterReloadFromSpiFlash(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    parameterReloadFromSpiFlash: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      parameterReloadFromSpiFlash,
      AddressMapping.ParameterReloadFromSpiFlashOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetParameterReloadFromSpiFlash');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ParameterReloadFromSpiFlashAddr;
    await this.connection.send(req);
  }
  // #11918
  async SetParameterStore2SpiFlash(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    parameterStore2SpiFlash: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      parameterStore2SpiFlash,
      AddressMapping.ParameterStore2SpiFlashOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetParameterStore2SpiFlash');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ParameterStore2SpiFlashAddr;
    await this.connection.send(req);
  }
  // #11929
  async SetParameterSender3D(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    parameterSender3D: number,
  ): Promise<void> {
    const $data = encodeUIntLE(parameterSender3D, AddressMapping.ParameterStore2SpiFlashOccupancy);
    const req = new Request($data, bBroadcast, 'SetParameterSender3D');
    req.destination = addr;
    req.deviceType = 4;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ParameterStore2SpiFlashAddr;
    await this.connection.send(req);
  }
  // #11940
  async SetParameterCorrectCoefficientComponent(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    parameterChromaOrBrightness: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      parameterChromaOrBrightness,
      AddressMapping.CorrectCoefficientComponentOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetParameterCorrectCoefficientComponent');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.CorrectCoefficientComponent;
    await this.connection.send(req);
  }
  // #11951
  async SetExtendLoadData(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBroadcast, 'SetExtendLoadData');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMappingScanner.ExtendLoadParameterAddr;
    await this.connection.send(req);
  }
  // #11960
  async SetRecaculateParameter(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    recaculateParameter: number,
  ): Promise<void> {
    const $data = encodeUIntLE(recaculateParameter, AddressMapping.RecaculateParameterOccupancy);
    const req = new Request($data, bBroadcast, 'SetRecaculateParameter');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.RecaculateParameterAddr;
    await this.connection.send(req);
  }
  // #11970
  async SetGenLinearScanBoardRunLineTable(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    genLinearTable: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      genLinearTable,
      AddressMapping.GenLinearScanBoardRunLineTableOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetGenLinearScanBoardRunLineTable');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GenLinearScanBoardRunLineTableAddr;
    await this.connection.send(req);
  }
  // #11980
  async SetCoefficienceFromDvi(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    coefficienceFromDvi: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      coefficienceFromDvi,
      AddressMapping.WriteCoefficienceFromDviOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetCoefficienceFromDvi');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.WriteCoefficienceFromDviAddr;
    await this.connection.send(req);
  }
  // #11990
  async SetCoefficienceFromDviCommon(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
  ): Promise<void> {
    const req = new Request([1], bBroadcast, 'SetCoefficienceFromDviCommon');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.WriteCommonCoefficienceFromDviAddr;
    await this.connection.send(req);
  }
  // #12000
  async SaveCoefficienceCommon(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    val: number,
  ): Promise<void> {
    const req = new Request([val], bBroadcast, 'SaveCoefficienceCommon');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SaveCommonCoefficienceAddr;
    await this.connection.send(req);
  }
  // #12010
  async SetStoreStartingLogoImage(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    storeStartingLogoImage: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      storeStartingLogoImage,
      AddressMapping.StoreStartingLogoImageOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetStoreStartingLogoImage');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.StoreStartingLogoImageAddr;
    await this.connection.send(req);
  }
  // #12020
  async SetStoreNoSignalLogoImage(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    storeNoSignalLogoImage: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      storeNoSignalLogoImage,
      AddressMapping.StoreNoSignalLogoImageOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetStoreNoSignalLogoImage');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.StoreNoSignalLogoImageAddr;
    await this.connection.send(req);
  }
  // #12030
  async SetStartLedCheck(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    startLedCheck: number,
  ): Promise<void> {
    const $data = encodeUIntLE(startLedCheck, AddressMapping.StartLedCheckOccupancy);
    const req = new Request($data, bBroadcast, 'SetStartLedCheck');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.StartLedCheckAddr;
    await this.connection.send(req);
  }
  // #12040
  async SetReadColorCoef(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    val: number,
  ): Promise<void> {
    const req = new Request([val], bBroadcast, 'SetReadColorCoef');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SetReadColorCoefAddr;
    await this.connection.send(req);
  }
  // #12050
  async SetConfigRegister(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBroadcast, 'SetConfigRegister');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.WriteConfigRegisterAddr;
    await this.connection.send(req);
  }
  // #12059
  async SetConfigRegister2017(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.WriteConfigRegisterOccupancy2017TD)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'SetConfigRegister2017');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.WriteConfigRegisterAddr2017TD;
    await this.connection.send(req);
  }
  // #12068
  async SetConfigRegisterFor2200(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBroadcast, 'SetConfigRegisterFor2200');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.WriteConfigRegisterAddrFor2200;
    await this.connection.send(req);
  }
  // #12081
  async Read2200RegisterData(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.WriteConfigRegisterOccupancyFor2200,
      'Read2200RegisterData',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.WriteConfigRegisterAddrFor2200;
    return (await this.connection.send(req)).data;
  }
  // #12090
  async SetConfigRegisterFor2020(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== 1) throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'SetConfigRegisterFor2020');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.WriteConfigRegisterAddrFor2020;
    await this.connection.send(req);
  }
  // #12099
  async Set5359RegAddress(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBroadcast, 'Set5359RegAddress');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Register5359Addres;
    await this.connection.send(req);
  }
  // #12108
  async Read5359RegAddress(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    dataLength: number,
  ): Promise<Buffer> {
    const req = new Request(dataLength, 'Read5359RegAddress');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Register5359Addres;
    return (await this.connection.send(req)).data;
  }
  // #12117
  async Write6867RegData(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBroadcast, 'Write6867RegData');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Register6867RegAddress;
    await this.connection.send(req);
  }
  // #12126
  async Read6867RegData(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    dataLength: number,
  ): Promise<Buffer> {
    const req = new Request(dataLength, 'Read6867RegData');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Register6867RegAddress;
    return (await this.connection.send(req)).data;
  }
  // #12135
  async SetAreaCoefsOperate(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.AreaCoefsOperateOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'SetAreaCoefsOperate');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.AreaCoefsOperateAddr;
    await this.connection.send(req);
  }
  // #12144
  async SetConfigRegisterWriteType2(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBroadcast, 'SetConfigRegisterWriteType2');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ConfigRegisterWriteType2Addr;
    await this.connection.send(req);
  }
  // #12158
  async SetConfigRegisterWrite3(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBroadcast, 'SetConfigRegisterWrite3');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ConfigRegisterWrite3Addr;
    await this.connection.send(req);
  }
  // #12167
  async SetIntialRegConfigData(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.IntialRegConfigOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'SetIntialRegConfigData');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.IntialRegConfigAddr;
    await this.connection.send(req);
  }
  // #12176
  async SetUseColorAdjustMatrix(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    isEnableClrMatrix: boolean,
  ): Promise<void> {
    const req = new Request(isEnableClrMatrix ? [5] : [255], bBroadcast, 'SetUseColorAdjustMatrix');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.UseColorAdjustMatrixAddr;
    await this.connection.send(req);
  }
  // #12194
  async ReadConfigRegiste3rRead(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(AddressMapping.Config3RegisterOccupancy, 'ReadConfigRegiste3rRead');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Config3RegisterWriteAddr;
    return (await this.connection.send(req)).data;
  }
  // #12214
  async SetConfigRegisterWrite4(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBroadcast, 'SetConfigRegisterWrite4');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Config3RegisterWriteAddr;
    await this.connection.send(req);
  }
  // #12223
  async SetConfigRegisterWrite4_1(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.Config3RegisterOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'SetConfigRegisterWrite4_1');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ConfigRegisterWriteAddr4;
    await this.connection.send(req);
  }
  // #12231
  async SetConfigRegisterWrite5(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBroadcast, 'SetConfigRegisterWrite5');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ConfigRegisterWriteAddr5;
    await this.connection.send(req);
  }
  // #12239
  async SetConfigRegisterWrite6(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.Config3RegisterOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'SetConfigRegisterWrite6');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ConfigRegisterWriteAddr6;
    await this.connection.send(req);
  }
  // #12247
  async SetConfigSpecialRegisterWrite(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.ConfigSpecialRegisterOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'SetConfigSpecialRegisterWrite');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ConfigSpecialRegisterAddr;
    await this.connection.send(req);
  }
  // #12256
  async Set2055RegisterWrite(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.Config2055RegisterOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'Set2055RegisterWrite');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Config2055RegisterAddr;
    await this.connection.send(req);
  }
  // #12265
  async Read2055RegisterData(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(AddressMapping.Config2055RegisterOccupancy, 'Read2055RegisterData');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Config2055RegisterAddr;
    return (await this.connection.send(req)).data;
  }
  // #12286
  async Set2055UnitRegisterWrite(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
    unit: number,
  ): Promise<void> {
    const req = new Request(data, bBroadcast, 'Set2055UnitRegisterWrite');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Config2055RegisterAddr + unit * 8;
    await this.connection.send(req);
  }
  // #12296
  async Read2055UnitRegisterData(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    unit: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Config2055UnitRegisterOccupancy,
      'Read2055UnitRegisterData',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Config2055RegisterAddr + unit * 8;
    return (await this.connection.send(req)).data;
  }
  // #12339
  async ReadWheelReadingCureParameterToFactoryAreaData(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.GeneralPurposeRegisterOccupancy,
      'ReadWheelReadingCureParameterToFactoryAreaData',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GeneralPurposeRegisterAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #12360
  async ReadOnePackageSBParameters(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(MaxValueInfo.MAX_PARAMETER_TABLE_LEN, 'ReadOnePackageSBParameters');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = 33554432;
    return (await this.connection.send(req)).data;
  }
  // #12370
  async ReadOnePackageSBParameters_1(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    dataLength: number,
  ): Promise<Buffer> {
    const req = new Request(dataLength, 'ReadOnePackageSBParameters_1');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = 33554432;
    return (await this.connection.send(req)).data;
  }
  // #12404
  async SetOnePackageSBParameters(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== MaxValueInfo.MAX_PARAMETER_TABLE_LEN)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'SetOnePackageSBParameters');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = 33554432;
    await this.connection.send(req);
  }
  // #12414
  async ReadLowAshCompensation(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(AddressMapping.LowAshCompensationOccupancy, 'ReadLowAshCompensation');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.LowAshCompensationAddr;
    return (await this.connection.send(req)).data;
  }
  // #12435
  async SetLowAshCompensation(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.LowAshCompensationOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'SetLowAshCompensation');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.LowAshCompensationAddr;
    await this.connection.send(req);
  }
  // #12444
  async ReadReduceHighContrast(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.ReduceHighContrastOccupancy, 'ReadReduceHighContrast');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ReduceHighContrastAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #12465
  async SetReduceHighContrast(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    reduceHighData: number,
  ): Promise<void> {
    const $data = encodeUIntLE(reduceHighData, AddressMapping.ReduceHighContrastOccupancy);
    const req = new Request($data, bBroadcast, 'SetReduceHighContrast');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ReduceHighContrastAddr;
    await this.connection.send(req);
  }
  // #12487
  async SetEnSwipErrorPoint(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.EnSwipErrorPointOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'SetEnSwipErrorPoint');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.EnSwipErrorPointAddr;
    await this.connection.send(req);
  }
  // #12496
  async Set16259EnSwipErrorPoint(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.ErrorPoint16259Occupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'Set16259EnSwipErrorPoint');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ErrorPoint16259Addr;
    await this.connection.send(req);
  }
  // #12505
  async ReadGamma(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.GammaOccupancy, 'ReadGamma');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GammaAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #12525
  async SetGamma(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    gamma: number,
  ): Promise<void> {
    const $data = encodeUIntLE(gamma, AddressMapping.GammaOccupancy);
    const req = new Request($data, bBroadcast, 'SetGamma');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GammaAddr;
    await this.connection.send(req);
  }
  // #12535
  async SetLowGrayPull(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number,
  ): Promise<void> {
    const req = new Request([data], bBroadcast, 'SetLowGrayPull');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerLowGrayXbitCloseAddr;
    await this.connection.send(req);
  }
  // #12544
  async SetWhiteBrightValue(
    tGScanPostion: {
      PortIndex: number;
      ScanIndex: number;
      SenderIndex: number;
    },
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBroadcast, 'SetWhiteBrightValue');
    req.destination = tGScanPostion.SenderIndex;
    req.deviceType = 1;
    req.port = tGScanPostion.PortIndex;
    req.rcvIndex = tGScanPostion.ScanIndex;
    req.address = AddressMappingScanner.Scanner_WhiteBrightAddr;
    await this.connection.send(req);
  }
  // #12553
  async SetCorrectionThresholdState(
    tGScanPostion: {
      PortIndex: number;
      ScanIndex: number;
      SenderIndex: number;
    },
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMappingScanner.Scanner_CorrectionThresholdStateAddr_length)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'SetCorrectionThresholdState');
    req.destination = tGScanPostion.SenderIndex;
    req.deviceType = 1;
    req.port = tGScanPostion.PortIndex;
    req.rcvIndex = tGScanPostion.ScanIndex;
    req.address = AddressMappingScanner.Scanner_CorrectionThresholdStateAddr;
    await this.connection.send(req);
  }
  // #12562
  async SetCorrectionThresholdGamma(
    tGScanPostion: {
      PortIndex: number;
      ScanIndex: number;
      SenderIndex: number;
    },
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMappingScanner.Scanner_CorrectionThresholdGammaAddr_length)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'SetCorrectionThresholdGamma');
    req.destination = tGScanPostion.SenderIndex;
    req.deviceType = 1;
    req.port = tGScanPostion.PortIndex;
    req.rcvIndex = tGScanPostion.ScanIndex;
    req.address = AddressMappingScanner.Scanner_CorrectionThresholdGammaAddr;
    await this.connection.send(req);
  }
  // #12571
  async SetCorrectionCommCoef(
    tGScanPostion: {
      PortIndex: number;
      ScanIndex: number;
      SenderIndex: number;
    },
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMappingScanner.Scanner_CorrectionCommCoefAddr_length)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'SetCorrectionCommCoef');
    req.destination = tGScanPostion.SenderIndex;
    req.deviceType = 1;
    req.port = tGScanPostion.PortIndex;
    req.rcvIndex = tGScanPostion.ScanIndex;
    req.address = AddressMappingScanner.Scanner_CorrectionCommCoefAddr;
    await this.connection.send(req);
  }
  // #12580
  async SetHighThreshold(
    tGScanPostion: {
      PortIndex: number;
      ScanIndex: number;
      SenderIndex: number;
    },
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMappingScanner.Scanner_CorrectionMulitCoefAddr_length)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'SetHighThreshold');
    req.destination = tGScanPostion.SenderIndex;
    req.deviceType = 1;
    req.port = tGScanPostion.PortIndex;
    req.rcvIndex = tGScanPostion.ScanIndex;
    req.address = AddressMappingScanner.Scanner_CorrectionMulitCoefAddr;
    await this.connection.send(req);
  }
  // #12589
  async SetCorrectionWhiteThresholdSate(
    tGScanPostion: {
      PortIndex: number;
      ScanIndex: number;
      SenderIndex: number;
    },
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMappingScanner.Scanner_Dynamic_ColorMode_length)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'SetCorrectionWhiteThresholdSate');
    req.destination = tGScanPostion.SenderIndex;
    req.deviceType = 1;
    req.port = tGScanPostion.PortIndex;
    req.rcvIndex = tGScanPostion.ScanIndex;
    req.address = AddressMappingScanner.Scanner_Dynamic_ColorModeAddr;
    await this.connection.send(req);
  }
  // #12598
  async SetCorrectionWhiteThresholdValue(
    tGScanPostion: {
      PortIndex: number;
      ScanIndex: number;
      SenderIndex: number;
    },
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMappingScanner.Scanner_CorrectionWhiteThresholdValueAddr_length)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'SetCorrectionWhiteThresholdValue');
    req.destination = tGScanPostion.SenderIndex;
    req.deviceType = 1;
    req.port = tGScanPostion.PortIndex;
    req.rcvIndex = tGScanPostion.ScanIndex;
    req.address = AddressMappingScanner.Scanner_CorrectionWhiteThresholdValueAddr;
    await this.connection.send(req);
  }
  // #12607
  async SetCorrectPaintThresholdValue(
    tGScanPostion: {
      PortIndex: number;
      ScanIndex: number;
      SenderIndex: number;
    },
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMappingScanner.Scanner_CorrectPaintThresholdValueAddr_length)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'SetCorrectPaintThresholdValue');
    req.destination = tGScanPostion.SenderIndex;
    req.deviceType = 1;
    req.port = tGScanPostion.PortIndex;
    req.rcvIndex = tGScanPostion.ScanIndex;
    req.address = AddressMappingScanner.Scanner_CorrectPaintThresholdValueAddr;
    await this.connection.send(req);
  }
  // #12616
  async SetLowGrayPullNew(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number,
  ): Promise<void> {
    const req = new Request([data], bBroadcast, 'SetLowGrayPullNew');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerLowGrayXbitOpenAddr;
    await this.connection.send(req);
  }
  // #12625
  async GetWhiteBrightValue(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.ScannerWhiteBrightAddOccupancy, 'GetWhiteBrightValue');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerWhiteBrightAdd;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #12634
  async GetSoftSpacePull(addr: number, portAddr: number, scanBoardAddr: number): Promise<Buffer> {
    const req = new Request(AddressMapping.ScannerSoftSpaceOccupancy, 'GetSoftSpacePull');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerSoftSpace;
    return (await this.connection.send(req)).data;
  }
  // #12643
  async SetSoftSpacePull(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBroadcast, 'SetSoftSpacePull');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_LowPayValueAddr;
    await this.connection.send(req);
  }
  // #12652
  async SetLSGammatParameter(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBroadcast, 'SetLSGammatParameter');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_LSGammatParameterAddr;
    await this.connection.send(req);
  }
  // #12661
  async ReadCorrectThresholdInfo(tGScanPostion: {
    PortIndex: number;
    ScanIndex: number;
    SenderIndex: number;
  }): Promise<Buffer> {
    const req = new Request(
      AddressMappingScanner.Scanner_CorrectionThresholdBaseAddr_length,
      'ReadCorrectThresholdInfo',
    );
    req.destination = tGScanPostion.SenderIndex;
    req.deviceType = 1;
    req.port = tGScanPostion.PortIndex;
    req.rcvIndex = tGScanPostion.ScanIndex;
    req.address = AddressMappingScanner.Scanner_CorrectionThresholdBaseAddr;
    return (await this.connection.send(req)).data;
  }
  // #12670
  async SetSenderConrectionMode(addr: number, bBroadcast: boolean, isOpen: boolean): Promise<void> {
    const req = new Request(isOpen ? [168] : [0], bBroadcast, 'SetSenderConrectionMode');
    req.destination = addr;
    req.address = AddressMapping.SenderCorrectionModeAddr;
    await this.connection.send(req);
  }
  // #12686
  async SetScanConrectionMode(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    isOpen: boolean,
  ): Promise<void> {
    const req = new Request(isOpen ? [85] : [170], bBroadcast, 'SetScanConrectionMode');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerCorrectionModeAddr;
    await this.connection.send(req);
  }
  // #12702
  async ReadGrayBit(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.GrayBitOccupancy, 'ReadGrayBit');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GrayBitAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #12722
  async SetGrayBit(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    grayBit: number,
  ): Promise<void> {
    const $data = encodeUIntLE(grayBit, AddressMapping.GrayBitOccupancy);
    const req = new Request($data, bBroadcast, 'SetGrayBit');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GrayBitAddr;
    await this.connection.send(req);
  }
  // #12732
  async ReadUCS512CDisplayMode(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.GrayBitOccupancy, 'ReadUCS512CDisplayMode');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.UCS512CDisplayModeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #12752
  async SetUCS512CDisplayMode(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    displayMode: number,
  ): Promise<void> {
    const $data = encodeUIntLE(displayMode, AddressMapping.GrayBitOccupancy);
    const req = new Request($data, bBroadcast, 'SetUCS512CDisplayMode');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.UCS512CDisplayModeAddr;
    await this.connection.send(req);
  }
  // #12762
  async ReadGlobalBrightness(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.GlobalBrightnessOccupancy, 'ReadGlobalBrightness');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GlobalBrightnessAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #12793
  async SetGlobalBrightness(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    globalBrightness: number,
  ): Promise<void> {
    const $data = encodeUIntLE(globalBrightness, AddressMapping.GlobalBrightnessOccupancy);
    const req = new Request($data, bBroadcast, 'SetGlobalBrightness');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GlobalBrightnessAddr;
    await this.connection.send(req);
  }
  // #12803
  async SetAdaptiveFourSystemGlobalBrightness(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.FourSystemAdaptiveBrightnessOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'SetAdaptiveFourSystemGlobalBrightness');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.FourSystemAdaptiveBrightnessAddr;
    await this.connection.send(req);
  }
  // #12812
  async SetGlobalBrightnessOf2053(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    globalBrightness: number,
  ): Promise<void> {
    const $data = encodeUIntLE(globalBrightness, AddressMapping.GlobalBrightnessOf2053Occupancy);
    const req = new Request($data, bBroadcast, 'SetGlobalBrightnessOf2053');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GlobalBrightnessOf2053Addr;
    await this.connection.send(req);
  }
  // #12822
  async SetRedBrightness(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    redBrightness: number,
  ): Promise<void> {
    const $data = encodeUIntLE(redBrightness, AddressMapping.RedBrightnessOccupancy);
    const req = new Request($data, bBroadcast, 'SetRedBrightness');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.RedBrightnessAddr;
    await this.connection.send(req);
  }
  // #12832
  async SetRedBrightnessEx(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    redBrightnessEx: number,
  ): Promise<void> {
    const req = new Request([redBrightnessEx], bBroadcast, 'SetRedBrightnessEx');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.RedBrightnessExAddr;
    await this.connection.send(req);
  }
  // #12841
  async SetGreenBrightness(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    greenBrightness: number,
  ): Promise<void> {
    const $data = encodeUIntLE(greenBrightness, AddressMapping.GreenBrightnessOccupancy);
    const req = new Request($data, bBroadcast, 'SetGreenBrightness');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GreenBrightnessAddr;
    await this.connection.send(req);
  }
  // #12857
  async SetGreenBrightnessEx(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    greenBrightnessEx: number,
  ): Promise<void> {
    const req = new Request([greenBrightnessEx], bBroadcast, 'SetGreenBrightnessEx');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GreenBrightnessExAddr;
    await this.connection.send(req);
  }
  // #12866
  async SetBlueBrightness(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    blueBrightness: number,
  ): Promise<void> {
    const $data = encodeUIntLE(blueBrightness, AddressMapping.BlueBrightnessOccupancy);
    const req = new Request($data, bBroadcast, 'SetBlueBrightness');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.BlueBrightnessAddr;
    await this.connection.send(req);
  }
  // #12876
  async SetBlueBrightnessEx(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    blueBrightnessEx: number,
  ): Promise<void> {
    const req = new Request([blueBrightnessEx], bBroadcast, 'SetBlueBrightnessEx');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.BlueBrightnessExAddr;
    await this.connection.send(req);
  }
  // #12885
  async SetWhiteBrightness(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    whiteBrightness: number,
  ): Promise<void> {
    const req = new Request(
      [whiteBrightness, whiteBrightness >>> 8],
      bBroadcast,
      'SetWhiteBrightness',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMappingScanner.Scanner_WhiteBrightAddr;
    await this.connection.send(req);
  }
  // #12899
  async ReadVRedBrightness(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.VRedBrightnessOccupancy, 'ReadVRedBrightness');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.VRedBrightnessAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #12919
  async SetVRedBrightness(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    vRedBrightness: number,
  ): Promise<void> {
    const $data = encodeUIntLE(vRedBrightness, AddressMapping.VRedBrightnessOccupancy);
    const req = new Request($data, bBroadcast, 'SetVRedBrightness');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.VRedBrightnessAddr;
    await this.connection.send(req);
  }
  // #12929
  async ReadScreenDriveType(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.ScreenDriveTypeOccupancy, 'ReadScreenDriveType');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScreenDriveTypeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #12957
  async SetScreenDriveType(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    driverType: ScreenDriveTypeEnum,
  ): Promise<void> {
    const $data = encodeUIntLE(driverType, AddressMapping.ScreenDriveTypeOccupancy);
    const req = new Request($data, bBroadcast, 'SetScreenDriveType');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScreenDriveTypeAddr;
    await this.connection.send(req);
  }
  // #12967
  async ReadAllBrightnessInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(AddressMapping.AllBrightnessInfoOccupancy, 'ReadAllBrightnessInfo');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.AllBrightnessInfoAddr;
    return (await this.connection.send(req)).data;
  }
  // #13000
  async ReadRGBBrightness(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.RGBBrightnessOccupancy, 'ReadRGBBrightness');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.RGBBrightnessAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #13030
  async SetRGBBrightness(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    redBrightness: number,
    greenBrightness: number,
    blueBrightness: number,
    vRedBrightness: number,
  ): Promise<void> {
    const req = new Request(
      [redBrightness, greenBrightness, blueBrightness, vRedBrightness],
      bBroadcast,
      'SetRGBBrightness',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.RGBBrightnessAddr;
    await this.connection.send(req);
  }
  // #13044
  async ReadDclkHighRatio(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.DclkHighRatioOccupancy, 'ReadDclkHighRatio');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DclkHighRatioAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #13064
  async SetDclkHighRatio(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    dclkHighRatio: number,
  ): Promise<void> {
    const $data = encodeUIntLE(dclkHighRatio, AddressMapping.DclkHighRatioOccupancy);
    const req = new Request($data, bBroadcast, 'SetDclkHighRatio');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DclkHighRatioAddr;
    await this.connection.send(req);
  }
  // #13074
  async ReadDataDirection(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.DataDirectionOccupancy, 'ReadDataDirection');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DataDirectionAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #13101
  async SetDataDirection(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    dataDriection: DataDirectionTypeEnum,
  ): Promise<void> {
    const $data = encodeUIntLE(dataDriection, AddressMapping.DataDirectionOccupancy);
    const req = new Request($data, bBroadcast, 'SetDataDirection');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DataDirectionAddr;
    await this.connection.send(req);
  }
  // #13111
  async ReadModuleWidth(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.ModuleWidthOccupancy, 'ReadModuleWidth');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ModuleWidthAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #13131
  async SetModuleWidth(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    moduleWidth: number,
  ): Promise<void> {
    const $data = encodeUIntLE(moduleWidth, AddressMapping.ModuleWidthOccupancy);
    const req = new Request($data, bBroadcast, 'SetModuleWidth');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ModuleWidthAddr;
    await this.connection.send(req);
  }
  // #13141
  async SetScanSwitchMode(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    switchMode: number,
  ): Promise<void> {
    const $data = encodeUIntLE(switchMode, AddressMapping.SwitchModeOccupancy);
    const req = new Request($data, bBroadcast, 'SetScanSwitchMode');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SwitchModeAddr;
    await this.connection.send(req);
  }
  // #13151
  async ReadModuleHeight(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.ModuleHeightOccupancy, 'ReadModuleHeight');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ModuleHeightAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #13171
  async SetModuleHeight(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    moduleHeight: number,
  ): Promise<void> {
    const $data = encodeUIntLE(moduleHeight, AddressMapping.ModuleHeightOccupancy);
    const req = new Request($data, bBroadcast, 'SetModuleHeight');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ModuleHeightAddr;
    await this.connection.send(req);
  }
  // #13181
  async ReadModuleWidthAndHeigth(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.ModuleWidthAndHeightOccupancy,
      'ReadModuleWidthAndHeigth',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ModuleWidthAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #13204
  async ReadDriverType(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.DriverTypeOccupancy, 'ReadDriverType');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DriverTypeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #13231
  async SetDriverType(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    driverType: ChipTypeEnum,
  ): Promise<void> {
    const $data = encodeUIntLE(driverType, AddressMapping.DriverTypeOccupancy);
    const req = new Request($data, bBroadcast, 'SetDriverType');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DriverTypeAddr;
    await this.connection.send(req);
  }
  // #13241
  async ReadDriverType2Byte(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.DriverTypeOccupancy2Byte, 'ReadDriverType2Byte');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DriverTypeAddr2Byte;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #13262
  async SetDriverType2Byte(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    driverType2Byte: number,
  ): Promise<void> {
    const $data = encodeUIntLE(driverType2Byte, AddressMapping.DriverTypeOccupancy);
    const req = new Request($data, bBroadcast, 'SetDriverType2Byte');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DriverTypeAddr2Byte;
    await this.connection.send(req);
  }
  // #13272
  async ReadScanMode(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.ScanModeOccupancy, 'ReadScanMode');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScanModeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #13299
  async SetScanMode(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    scanMode: ScanTypeEnum,
  ): Promise<void> {
    const $data = encodeUIntLE(scanMode, AddressMapping.ScanModeOccupancy);
    const req = new Request($data, bBroadcast, 'SetScanMode');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScanModeAddr;
    await this.connection.send(req);
  }
  // #13309
  async ReadOEPority(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.OEPorityOccupancy, 'ReadOEPority');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.OEPorityAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #13336
  async SetOEPority(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    oEPority: OEPolarityTypeEnum,
  ): Promise<void> {
    const $data = encodeUIntLE(oEPority, AddressMapping.OEPorityOccupancy);
    const req = new Request($data, bBroadcast, 'SetOEPority');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.OEPorityAddr;
    await this.connection.send(req);
  }
  // #13346
  async ReadDecodeType(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.DecodeTypeOccupancy, 'ReadDecodeType');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DecodeTypeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #13373
  async SetDecodeType(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    decodeType: DecodeTypeEnum,
  ): Promise<void> {
    const $data = encodeUIntLE(decodeType, AddressMapping.DecodeTypeOccupancy);
    const req = new Request($data, bBroadcast, 'SetDecodeType');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DecodeTypeAddr;
    await this.connection.send(req);
  }
  // #13383
  async ReadGroupNumInModule(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.GroupNumInModuleOccupancy, 'ReadGroupNumInModule');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GroupNumInModuleAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #13403
  async SetGroupNumInModule(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    groupNumInModule: number,
  ): Promise<void> {
    const $data = encodeUIntLE(groupNumInModule, AddressMapping.GroupNumInModuleOccupancy);
    const req = new Request($data, bBroadcast, 'SetGroupNumInModule');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GroupNumInModuleAddr;
    await this.connection.send(req);
  }
  // #13413
  async ReadDataGroupSequence(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.DataGroupSequenceOccupancy, 'ReadDataGroupSequence');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DataGroupSequenceAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #13438
  async SetDataGroupSequence(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    dataGroupSequence: number[] | Buffer,
  ): Promise<void> {
    if (dataGroupSequence === null) {
      throw new RangeError('Invalid request arguments');
    }
    let array: Buffer | null = Buffer.alloc(AddressMapping.DataGroupSequenceOccupancy);
    for (
      let i = 0;
      i < array.length && dataGroupSequence.length > (((Math.imul(2, i) | 0) + 1) | 0);
      i++
    ) {
      array.writeUInt8(
        ((setterPayload.at(dataGroupSequence, Math.imul(2, i) | 0) +
          (setterPayload.at(dataGroupSequence, ((Math.imul(2, i) | 0) + 1) | 0) << 4)) |
          0) &
          255 &
          255,
        i,
      );
    }
    let num: number = (AddressMapping.DataGroupSequenceAddr >>> 16) & 65535;
    let num2: number = AddressMapping.DataGroupSequenceAddr & 65535;
    if (array.length !== AddressMapping.DataGroupSequenceOccupancy)
      throw new RangeError('Invalid payload length');
    const req = new Request(array, bBroadcast, 'SetDataGroupSequence');
    req.destination = addr;
    req.deviceType = 1 & 255;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #13456
  async ReadModuelCols(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.ModuleColsOccupancy, 'ReadModuelCols');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ModuleColsAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #13476
  async SetModuelCols(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    moduleCols: number,
  ): Promise<void> {
    const $data = encodeUIntLE(moduleCols, AddressMapping.ModuleColsOccupancy);
    const req = new Request($data, bBroadcast, 'SetModuelCols');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ModuleColsAddr;
    await this.connection.send(req);
  }
  // #13486
  async ReadModuelRows(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.ModuleRowsOccupancy, 'ReadModuelRows');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ModuleRowsAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #13506
  async SetModuelRows(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    moduleRows: number,
  ): Promise<void> {
    const $data = encodeUIntLE(moduleRows, AddressMapping.ModuleRowsOccupancy);
    const req = new Request($data, bBroadcast, 'SetModuelRows');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ModuleRowsAddr;
    await this.connection.send(req);
  }
  // #13516
  async ReadControlWidth(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.ControlWidthOccupancy, 'ReadControlWidth');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ControlWidthAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #13536
  async SetControlWidth(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    controlWidth: number,
  ): Promise<void> {
    const $data = encodeUIntLE(controlWidth, AddressMapping.ControlWidthOccupancy);
    const req = new Request($data, bBroadcast, 'SetControlWidth');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ControlWidthAddr;
    await this.connection.send(req);
  }
  // #13546
  async ReadControlHeight(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.ControlHeightOccupancy, 'ReadControlHeight');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ControlHeightAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #13566
  async SetControlHeight(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    controlHeight: number,
  ): Promise<void> {
    const $data = encodeUIntLE(controlHeight, AddressMapping.ControlHeightOccupancy);
    const req = new Request($data, bBroadcast, 'SetControlHeight');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ControlHeightAddr;
    await this.connection.send(req);
  }
  // #13576
  async ReadPhysicalTotalDataGroupNum(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.PhysicalTotalDataGroupNumOccupancy,
      'ReadPhysicalTotalDataGroupNum',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.PhysicalTotalDataGroupNumAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #13596
  async SetPhysicalTotalDataGroupNum(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    totalDataGroupNum: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      totalDataGroupNum,
      AddressMapping.PhysicalTotalDataGroupNumOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetPhysicalTotalDataGroupNum');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.PhysicalTotalDataGroupNumAddr;
    await this.connection.send(req);
  }
  // #13606
  async ReadICNumber(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.ICNumberOccupancy, 'ReadICNumber');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ICNumberAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #13626
  async SetICNumber(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    iCNumber: number,
  ): Promise<void> {
    const $data = encodeUIntLE(iCNumber, AddressMapping.ICNumberOccupancy);
    const req = new Request($data, bBroadcast, 'SetICNumber');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ICNumberAddr;
    await this.connection.send(req);
  }
  // #13636
  async ReadHalfFreqSetMode(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.HalfFreqSetModeOccupancy, 'ReadHalfFreqSetMode');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.HalfFreqSetModeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #13656
  async SetHalfFreqSetMode(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    totalDataGroupNum: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      totalDataGroupNum,
      AddressMapping.PhysicalTotalDataGroupNumOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetHalfFreqSetMode');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.HalfFreqSetModeAddr;
    await this.connection.send(req);
  }
  // #13666
  async ReadCascadeDiretion(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.CascadeDiretionOccupancy, 'ReadCascadeDiretion');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.CascadeDiretionAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #13693
  async SetCascadeDiretion(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    cascadeDiretion: ModuleCascadeDiretionEnum,
  ): Promise<void> {
    const $data = encodeUIntLE(cascadeDiretion, AddressMapping.CascadeDiretionOccupancy);
    const req = new Request($data, bBroadcast, 'SetCascadeDiretion');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.CascadeDiretionAddr;
    await this.connection.send(req);
  }
  // #13703
  async ReadTotalPointInTable(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.TotalPointInTableOccupancy, 'ReadTotalPointInTable');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.TotalPointInTableAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #13723
  async SetTotalPointInTable(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    totalPointInTable: number,
  ): Promise<void> {
    const $data = encodeUIntLE(totalPointInTable, AddressMapping.TotalPointInTableOccupancy);
    const req = new Request($data, bBroadcast, 'SetTotalPointInTable');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.TotalPointInTableAddr;
    await this.connection.send(req);
  }
  // #13733
  async ReadPointNumPerDrive(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.PointNumPerDriveOccupancy, 'ReadPointNumPerDrive');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.PointNumPerDriveAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #13753
  async SetPointNumPerDrive(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    pointNumPerDrive: number,
  ): Promise<void> {
    const $data = encodeUIntLE(pointNumPerDrive, AddressMapping.PointNumPerDriveOccupancy);
    const req = new Request($data, bBroadcast, 'SetPointNumPerDrive');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.PointNumPerDriveAddr;
    await this.connection.send(req);
  }
  // #13763
  async ReadIrregularScreenDrive(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.IrregularScreenDriveOccupancy,
      'ReadIrregularScreenDrive',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.IrregularScreenDriveAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #13791
  async SetIrregularScreenDrive(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    isIrregularScreenDrive: boolean,
  ): Promise<void> {
    const req = new Request(
      isIrregularScreenDrive ? [1] : [0],
      bBroadcast,
      'SetIrregularScreenDrive',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.IrregularScreenDriveAddr;
    await this.connection.send(req);
  }
  // #13809
  async ReadLogicalTotalDataGroupNum(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.LogicalTotalDataGroupNumOccupancy,
      'ReadLogicalTotalDataGroupNum',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.LogicalTotalDataGroupNumAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #13829
  async SetLogicalTotalDataGroupNum(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    logicalDataGroupNum: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      logicalDataGroupNum,
      AddressMapping.LogicalTotalDataGroupNumOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetLogicalTotalDataGroupNum');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.LogicalTotalDataGroupNumAddr;
    await this.connection.send(req);
  }
  // #13839
  async ReadDriverFucntion(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.DriverFucntionOccupancy, 'ReadDriverFucntion');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DriverFucntionAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #13859
  async SetDriverFucntion(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    driverFunc: number,
  ): Promise<void> {
    const $data = encodeUIntLE(driverFunc, AddressMapping.DriverFucntionOccupancy);
    const req = new Request($data, bBroadcast, 'SetDriverFucntion');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DriverFucntionAddr;
    await this.connection.send(req);
  }
  // #13869
  async ReadDExtendMode(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.DExtendModeOccupancy, 'ReadDExtendMode');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DExtendModeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #13889
  async SetDExtendMode(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    extendMode: number,
  ): Promise<void> {
    const $data = encodeUIntLE(extendMode, AddressMapping.DExtendModeOccupancy);
    const req = new Request($data, bBroadcast, 'SetDExtendMode');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DExtendModeAddr;
    await this.connection.send(req);
  }
  // #13899
  async ReadGrayDepth(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.GrayDepthOccupancy, 'ReadGrayDepth');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GrayDepthAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #13919
  async SetGrayDepth(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    grayDepth: number,
  ): Promise<void> {
    const $data = encodeUIntLE(grayDepth, AddressMapping.GrayDepthOccupancy);
    const req = new Request($data, bBroadcast, 'SetGrayDepth');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GrayDepthAddr;
    await this.connection.send(req);
  }
  // #13929
  async ReadGrayMode(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.GrayModeOccupancy, 'ReadGrayMode');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GrayModeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #13967
  async SetGrayMode(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    grayRealize: GrayRealizeTypeEnum,
    grayMode: GrayModeTypeEnum,
  ): Promise<void> {
    const $data = encodeUIntLE((grayRealize << 4) + grayMode, AddressMapping.GrayModeOccupancy);
    const req = new Request($data, bBroadcast, 'SetGrayMode');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GrayModeAddr;
    await this.connection.send(req);
  }
  // #13978
  async ReadRefNumPerVs(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.RefNumPerVsOccupancy, 'ReadRefNumPerVs');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.RefNumPerVsAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #13998
  async SetRefNumPerVs(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    refNumPerVs: number,
  ): Promise<void> {
    const $data = encodeUIntLE(refNumPerVs, AddressMapping.RefNumPerVsOccupancy);
    const req = new Request($data, bBroadcast, 'SetRefNumPerVs');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.RefNumPerVsAddr;
    await this.connection.send(req);
  }
  // #14010
  async ReadGhostRemoveMode(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.GhostRemoveModeOccupancy, 'ReadGhostRemoveMode');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GhostRemoveModeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #14037
  async SetGhostRemoveMode(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    ghostRemoveMode: GhostRemoveModeTypeEnum,
  ): Promise<void> {
    const $data = encodeUIntLE(ghostRemoveMode, AddressMapping.GhostRemoveModeOccupancy);
    const req = new Request($data, bBroadcast, 'SetGhostRemoveMode');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GhostRemoveModeAddr;
    await this.connection.send(req);
  }
  // #14047
  async ReadBlankUnitNumPerScan(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.BlankUnitNumPerScanOccupancy, 'ReadBlankUnitNumPerScan');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.BlankUnitNumPerScanAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #14067
  async SetBlankUnitNumPerScan(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    blankUnitNumPerScan: number,
  ): Promise<void> {
    const $data = encodeUIntLE(blankUnitNumPerScan, AddressMapping.BlankUnitNumPerScanOccupancy);
    const req = new Request($data, bBroadcast, 'SetBlankUnitNumPerScan');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.BlankUnitNumPerScanAddr;
    await this.connection.send(req);
  }
  // #14077
  async ReadRowChangePoint(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.RowChangePointOccupancy, 'ReadRowChangePoint');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.RowChangePointAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #14097
  async SetRowChangePoint(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    rowChangePoint: number,
  ): Promise<void> {
    const $data = encodeUIntLE(rowChangePoint, AddressMapping.RowChangePointOccupancy);
    const req = new Request($data, bBroadcast, 'SetRowChangePoint');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.RowChangePointAddr;
    await this.connection.send(req);
  }
  // #14107
  async ReadABCDRollOver(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.ABCDRollOverOccupancy, 'ReadABCDRollOver');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ABCDRollOverAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #14139
  async SetABCDRollOver(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    isRollOver: boolean,
  ): Promise<void> {
    const req = new Request(!isRollOver ? Buffer.alloc(1) : [1], bBroadcast, 'SetABCDRollOver');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ABCDRollOverAddr;
    await this.connection.send(req);
  }
  // #14170
  async SetABCDRollOver_1(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    isRollOver: boolean,
    isDescScan: boolean,
  ): Promise<void> {
    let array: Buffer | null = Buffer.alloc(AddressMapping.ABCDRollOverOccupancy);
    array.writeUInt8(0 & 255, 0);
    if (isRollOver) {
      array.writeUInt8((setterPayload.at(array, 0) | 1) & 255, 0);
    }
    if (isDescScan) {
      array.writeUInt8((setterPayload.at(array, 0) | 2) & 255, 0);
    }
    let num: number = (AddressMapping.ABCDRollOverAddr >>> 16) & 65535;
    let num2: number = AddressMapping.ABCDRollOverAddr & 65535;
    if (array.length !== AddressMapping.ABCDRollOverOccupancy)
      throw new RangeError('Invalid payload length');
    const req = new Request(array, bBroadcast, 'SetABCDRollOver_1');
    req.destination = addr;
    req.deviceType = 1 & 255;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #14189
  async ReadGclkNumPerScan(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.GclkNumPerScanOccupancy, 'ReadGclkNumPerScan');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GclkNumPerScanAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #14209
  async SetGclkNumPerScan(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    gclkNumPerScan: number,
  ): Promise<void> {
    const $data = encodeUIntLE(gclkNumPerScan, AddressMapping.GclkNumPerScanOccupancy);
    const req = new Request($data, bBroadcast, 'SetGclkNumPerScan');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GclkNumPerScanAddr;
    await this.connection.send(req);
  }
  // #14219
  async ReadLightTimePerSubFieldRatio(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.LightTimePerSubFieldRatioOccupancy,
      'ReadLightTimePerSubFieldRatio',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.LightTimePerSubFieldRatioAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #14239
  async SetLightTimePerSubFieldRatio(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    lightTimePerSubFieldRatio: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      lightTimePerSubFieldRatio,
      AddressMapping.LightTimePerSubFieldRatioOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetLightTimePerSubFieldRatio');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.LightTimePerSubFieldRatioAddr;
    await this.connection.send(req);
  }
  // #14249
  async ReadShiftUnitNumPerSubField(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.ShiftUnitNumPerSubFieldOccupancy,
      'ReadShiftUnitNumPerSubField',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ShiftUnitNumPerSubFieldAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #14269
  async SetShiftUnitNumPerSubField(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    shiftUnitNumPerSubField: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      shiftUnitNumPerSubField,
      AddressMapping.ShiftUnitNumPerSubFieldOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetShiftUnitNumPerSubField');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ShiftUnitNumPerSubFieldAddr;
    await this.connection.send(req);
  }
  // #14279
  async ReadTotalLightCdfResault(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.ScannerTotalLightCdfResaultOccupancy,
      'ReadTotalLightCdfResault',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerTotalLightCdfResaultddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #14299
  async SetTotalLightCdfResault(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    TotalLightCdfResault: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      TotalLightCdfResault,
      AddressMapping.ScannerTotalLightCdfResaultOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetTotalLightCdfResault');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerTotalLightCdfResaultddr;
    await this.connection.send(req);
  }
  // #14309
  async ReadTotalUnitNumPerSubField(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.TotalUnitNumPerSubFieldOccupancy,
      'ReadTotalUnitNumPerSubField',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.TotalUnitNumPerSubFieldAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #14329
  async SetTotalUnitNumPerSubField(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    totalUnitNumPerSubField: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      totalUnitNumPerSubField,
      AddressMapping.TotalUnitNumPerSubFieldOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetTotalUnitNumPerSubField');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.TotalUnitNumPerSubFieldAddr;
    await this.connection.send(req);
  }
  // #14339
  async ReadLightTimePerSubField(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.LightTimePerSubFieldOccupancy,
      'ReadLightTimePerSubField',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.LightTimePerSubFieldAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #14359
  async SetLightTimePerSubField(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    lightTimePerSubField: number,
  ): Promise<void> {
    const $data = encodeUIntLE(lightTimePerSubField, AddressMapping.LightTimePerSubFieldOccupancy);
    const req = new Request($data, bBroadcast, 'SetLightTimePerSubField');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.LightTimePerSubFieldAddr;
    await this.connection.send(req);
  }
  // #14369
  async ReadDclkUnitCycle(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.DclkUnitCycleOccupancy, 'ReadDclkUnitCycle');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DclkUnitCycleAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #14389
  async SetDclkUnitCycle(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    dclkUnitCycle: number,
  ): Promise<void> {
    const $data = encodeUIntLE(dclkUnitCycle, AddressMapping.DclkUnitCycleOccupancy);
    const req = new Request($data, bBroadcast, 'SetDclkUnitCycle');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DclkUnitCycleAddr;
    await this.connection.send(req);
  }
  // #14399
  async ReadDclkPhase(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.DclkPhaseOccupancy, 'ReadDclkPhase');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DclkPhaseAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #14419
  async SetDclkPhase(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    dclkPhase: number,
  ): Promise<void> {
    const $data = encodeUIntLE(dclkPhase, AddressMapping.DclkPhaseOccupancy);
    const req = new Request($data, bBroadcast, 'SetDclkPhase');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DclkPhaseAddr;
    await this.connection.send(req);
  }
  // #14429
  async ReadDclkHigh(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.DclkHighOccupancy, 'ReadDclkHigh');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DclkHighAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #14449
  async SetDclkHigh(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    dclkHigh: number,
  ): Promise<void> {
    const $data = encodeUIntLE(dclkHigh, AddressMapping.DclkHighOccupancy);
    const req = new Request($data, bBroadcast, 'SetDclkHigh');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DclkHighAddr;
    await this.connection.send(req);
  }
  // #14459
  async ReadGclkUnitCycle(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.GclkUnitCycleOccupancy, 'ReadGclkUnitCycle');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GclkUnitCycleAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #14479
  async SetGclkUnitCycle(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    gclkUnitCycle: number,
  ): Promise<void> {
    const $data = encodeUIntLE(gclkUnitCycle, AddressMapping.GclkUnitCycleOccupancy);
    const req = new Request($data, bBroadcast, 'SetGclkUnitCycle');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GclkUnitCycleAddr;
    await this.connection.send(req);
  }
  // #14489
  async ReadGclkPhase(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.GclkPhaseOccupancy, 'ReadGclkPhase');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GclkPhaseAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #14509
  async SetGclkPhase(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    gclkPhase: number,
  ): Promise<void> {
    const $data = encodeUIntLE(gclkPhase, AddressMapping.GclkPhaseOccupancy);
    const req = new Request($data, bBroadcast, 'SetGclkPhase');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GclkPhaseAddr;
    await this.connection.send(req);
  }
  // #14519
  async ReadGclkHigh(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.GclkHighOccupancy, 'ReadGclkHigh');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GclkHighAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #14539
  async SetGclkHigh(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    gclkHigh: number,
  ): Promise<void> {
    const $data = encodeUIntLE(gclkHigh, AddressMapping.GclkHighOccupancy);
    const req = new Request($data, bBroadcast, 'SetGclkHigh');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GclkHighAddr;
    await this.connection.send(req);
  }
  // #14549
  async ReadSubField(addr: number, portAddr: number, scanBoardAddr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.PartNumPerRefOccupancy +
        AddressMapping.SubFieldNum * AddressMapping.SubFieldOccupancy,
      'ReadSubField',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.PartNumPerRefAddr;
    return (await this.connection.send(req)).data;
  }
  // #14581
  async SetSubField(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    partNumPerRef: number,
    subFields: number[] | Buffer,
  ): Promise<void> {
    let num: number =
      (AddressMapping.PartNumPerRefOccupancy +
        (Math.imul(AddressMapping.SubFieldNum, AddressMapping.SubFieldOccupancy) | 0)) |
      0;
    let array: Buffer | null = Buffer.alloc(num);
    let bytes = setterPayload.patchInteger(AddressMapping.PartNumPerRefOccupancy, partNumPerRef);
    setterPayload.copy(bytes, 0, array, 0, AddressMapping.PartNumPerRefOccupancy);
    setterPayload.copy(
      subFields,
      0,
      array,
      AddressMapping.PartNumPerRefOccupancy,
      Math.imul(AddressMapping.SubFieldNum, AddressMapping.SubFieldOccupancy) | 0,
    );
    let num2: number = (AddressMapping.PartNumPerRefAddr >>> 16) & 65535;
    let num3: number = AddressMapping.PartNumPerRefAddr & 65535;
    if (array.length !== num) throw new RangeError('Invalid payload length');
    const req = new Request(array, bBroadcast, 'SetSubField');
    req.destination = addr;
    req.deviceType = 1 & 255;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num2 * 65536 + num3;
    await this.connection.send(req);
  }
  // #14595
  async SetThreeColor(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    partNumPerRef: number,
  ): Promise<void> {
    const req = new Request([partNumPerRef], bBroadcast, 'SetThreeColor');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SerialDotsNumPerColorAddr;
    await this.connection.send(req);
  }
  // #14606
  async ReadRowsCtrlByDataGroup(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.RowsCtrlByDataGroupOccupancy * AddressMapping.RowsCtrlByDataGroupNum,
      'ReadRowsCtrlByDataGroup',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.RowsCtrlByDataGroupAddr;
    return (await this.connection.send(req)).data;
  }
  // #14626
  async SetRowsCtrlByDataGroup(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    countCtrlByDataGroup: number[] | Buffer,
  ): Promise<void> {
    if (
      countCtrlByDataGroup.length !==
      AddressMapping.RowsCtrlByDataGroupOccupancy * AddressMapping.RowsCtrlByDataGroupNum
    )
      throw new TypeError(`Invalid buffer size: ${countCtrlByDataGroup.length}`);
    const req = new Request(countCtrlByDataGroup, bBroadcast, 'SetRowsCtrlByDataGroup');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.RowsCtrlByDataGroupAddr;
    await this.connection.send(req);
  }
  // #14641
  async ReadTotalGclkUnitNumPerScan(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.TotalGclkUnitNumPerScanOccupancy,
      'ReadTotalGclkUnitNumPerScan',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.TotalGclkUnitNumPerScanAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #14661
  async SetTotalGclkUnitNumPerScan(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    totalGclk: number,
  ): Promise<void> {
    const $data = encodeUIntLE(totalGclk, AddressMapping.TotalGclkUnitNumPerScanOccupancy);
    const req = new Request($data, bBroadcast, 'SetTotalGclkUnitNumPerScan');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.TotalGclkUnitNumPerScanAddr;
    await this.connection.send(req);
  }
  // #14671
  async ReadCorrectionOn(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.CorrectionOnOccupancy, 'ReadCorrectionOn');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.CorrectionOnAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #14680
  async SetCorrectionOnROELine(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    correctionInfo: number[] | Buffer,
  ): Promise<void> {
    if (correctionInfo.length !== AddressMapping.CorrectionOnOccupancy)
      throw new TypeError(`Invalid buffer size: ${correctionInfo.length}`);
    const req = new Request(correctionInfo, bBroadcast, 'SetCorrectionOnROELine');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.CorrectionOnAddr;
    await this.connection.send(req);
  }
  // #14742
  async SetCorrectionOnEx(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    bCorrectionOn: boolean,
  ): Promise<void> {
    const req = new Request(bCorrectionOn ? [5] : [0], bBroadcast, 'SetCorrectionOnEx');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.CorrectionOnExAddr;
    await this.connection.send(req);
  }
  // #14761
  async SetCorrectionOn(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    bCorrectionOn: boolean,
  ): Promise<void> {
    const req = new Request(bCorrectionOn ? [1] : [0], bBroadcast, 'SetCorrectionOn');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.CorrectionOnAddr;
    await this.connection.send(req);
  }
  // #14780
  async SetCorrectionOn_1(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    isOpenCorrect: boolean,
    type: CorrectTypeEnum,
    retainClrInfo: boolean,
  ): Promise<void> {
    let array: Buffer | null = Buffer.alloc(AddressMapping.CorrectionOnOccupancy);
    array.writeUInt8(0 & 255, 0);
    array.writeUInt8((setterPayload.at(array, 0) | (isOpenCorrect ? 1 : 0)) & 255 & 255, 0);
    array.writeUInt8((setterPayload.at(array, 0) | ((type | 0) << 1)) & 255 & 255, 0);
    array.writeUInt8((setterPayload.at(array, 0) | (!retainClrInfo ? 4 : 0)) & 255 & 255, 0);
    let num: number = (AddressMapping.CorrectionOnAddr >>> 16) & 65535;
    let num2: number = AddressMapping.CorrectionOnAddr & 65535;
    if (array.length !== AddressMapping.CorrectionOnOccupancy)
      throw new RangeError('Invalid payload length');
    const req = new Request(array, bBroadcast, 'SetCorrectionOn_1');
    req.destination = addr;
    req.deviceType = 1 & 255;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #14794
  async SetCorrectionOn_2(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number,
  ): Promise<void> {
    const req = new Request([data], bBroadcast, 'SetCorrectionOn_2');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.CorrectionOnAddr;
    await this.connection.send(req);
  }
  // #14805
  async SetLowlumCorrectionOn(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
  ): Promise<void> {
    const req = new Request([0], bBroadcast, 'SetLowlumCorrectionOn');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.LowlumCorrectionOnAddr;
    await this.connection.send(req);
  }
  // #14816
  async SetCorrectionOnROE(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    isOpenCorrect: boolean,
    type: CorrectTypeEnum,
    retainClrInfo: boolean,
  ): Promise<void> {
    let array: Buffer | null = Buffer.alloc(AddressMapping.CorrectionOnOccupancy);
    array.writeUInt8(0 & 255, 0);
    array.writeUInt8((setterPayload.at(array, 0) | (isOpenCorrect ? 1 : 0)) & 255 & 255, 0);
    array.writeUInt8((setterPayload.at(array, 0) | ((type | 0) << 1)) & 255 & 255, 0);
    array.writeUInt8((setterPayload.at(array, 0) | (!retainClrInfo ? 4 : 0)) & 255 & 255, 0);
    if (isOpenCorrect) {
      array.writeUInt8((setterPayload.at(array, 0) | 128) & 255 & 255, 0);
    }
    let num: number = (AddressMapping.CorrectionOnAddr >>> 16) & 65535;
    let num2: number = AddressMapping.CorrectionOnAddr & 65535;
    if (array.length !== AddressMapping.CorrectionOnOccupancy)
      throw new RangeError('Invalid payload length');
    const req = new Request(array, bBroadcast, 'SetCorrectionOnROE');
    req.destination = addr;
    req.deviceType = 1 & 255;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #14834
  async SetCorrectionOnROELine_1(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    isOpenCorrect: boolean,
    type: CorrectTypeEnum,
    retainClrInfo: boolean,
  ): Promise<void> {
    let array: Buffer | null = Buffer.alloc(AddressMapping.CorrectionOnOccupancy);
    array.writeUInt8(0 & 255, 0);
    array.writeUInt8((setterPayload.at(array, 0) | (isOpenCorrect ? 1 : 0)) & 255 & 255, 0);
    array.writeUInt8((setterPayload.at(array, 0) | ((type | 0) << 1)) & 255 & 255, 0);
    array.writeUInt8((setterPayload.at(array, 0) | (!retainClrInfo ? 4 : 0)) & 255 & 255, 0);
    if (isOpenCorrect) {
      array.writeUInt8((setterPayload.at(array, 0) | 64) & 255 & 255, 0);
    }
    let num: number = (AddressMapping.CorrectionOnAddr >>> 16) & 65535;
    let num2: number = AddressMapping.CorrectionOnAddr & 65535;
    if (array.length !== AddressMapping.CorrectionOnOccupancy)
      throw new RangeError('Invalid payload length');
    const req = new Request(array, bBroadcast, 'SetCorrectionOnROELine_1');
    req.destination = addr;
    req.deviceType = 1 & 255;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #14852
  async SetBrightDarkLineFixState(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    stateByte: number,
  ): Promise<void> {
    const req = new Request([stateByte], bBroadcast, 'SetBrightDarkLineFixState');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.BrightDarkLineFixStateAddr;
    await this.connection.send(req);
  }
  // #14863
  async SetBrightDarkLineFixStateEx(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    stateByte: number,
  ): Promise<void> {
    let array: Buffer | null;
    array = Buffer.alloc(AddressMapping.BrightDarkLineFixStateOccupancy);
    array.writeUInt8(stateByte & 255, 0);
    let num: number = (AddressMapping.BrightDarkLineFixStateExAddr >>> 16) & 65535;
    let num2: number = AddressMapping.BrightDarkLineFixStateExAddr & 65535;
    if (array.length !== AddressMapping.BrightDarkLineFixStateOccupancy)
      throw new RangeError('Invalid payload length');
    const req = new Request(array, bBroadcast, 'SetBrightDarkLineFixStateEx');
    req.destination = addr;
    req.deviceType = 1 & 255;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #14875
  async ReadCoefficientSource(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.CoefficientSourceOccupancy, 'ReadCoefficientSource');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.CoefficientSourceAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #14902
  async SetCoefficientSource(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    coefficienceSource: CoefficientSourceTypeEnum,
  ): Promise<void> {
    const $data = encodeUIntLE(coefficienceSource, AddressMapping.CoefficientSourceOccupancy);
    const req = new Request($data, bBroadcast, 'SetCoefficientSource');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.CoefficientSourceAddr;
    await this.connection.send(req);
  }
  // #14912
  async ReadShowLastFrameWhenCableNotConected(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.ShowLastFrameWhenCableNotConectedOccupancy,
      'ReadShowLastFrameWhenCableNotConected',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ShowLastFrameWhenCableNotConectedAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #14939
  async SetShowLastFrameWhenCableNotConected(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    showMode: ShowTypeWhenPortDisconnectedEnum,
  ): Promise<void> {
    const $data = encodeUIntLE(showMode, AddressMapping.ShowLastFrameWhenCableNotConectedOccupancy);
    const req = new Request($data, bBroadcast, 'SetShowLastFrameWhenCableNotConected');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ShowLastFrameWhenCableNotConectedAddr;
    await this.connection.send(req);
  }
  // #14949
  async ReadDisplayModeWhenNoSignal(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.ShowLastFrameWhenCableNotConectedOccupancy,
      'ReadDisplayModeWhenNoSignal',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ShowLastFrameWhenCableNotConectedAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #14977
  async SetDisplayModeWhenNoSignal(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    offLineStatusType: DisplayModeTypeEnum,
    noDVIStatusType: DisplayModeTypeEnum,
  ): Promise<void> {
    if (offLineStatusType === DisplayModeTypeEnum.Unknown) {
      throw new RangeError('Invalid request arguments');
    }
    if (noDVIStatusType === DisplayModeTypeEnum.Unknown) {
      throw new RangeError('Invalid request arguments');
    }
    let data: Buffer | null;
    data = (($offLineStatusType1: DisplayModeTypeEnum, $noDVIStatusType1: DisplayModeTypeEnum) => {
      let $data1: Buffer | null;
      $data1 = Buffer.alloc(AddressMapping.ShowLastFrameWhenCableNotConectedOccupancy);
      switch ($offLineStatusType1) {
        case DisplayModeTypeEnum.BlackScreen:
          $data1.writeUInt8(setterPayload.at($data1, 0) & 255, 0);
          break;
        case DisplayModeTypeEnum.LastFrame:
          $data1.writeUInt8((setterPayload.at($data1, 0) | 1) & 255 & 255, 0);
          break;
        case DisplayModeTypeEnum.ShowLogo:
          $data1.writeUInt8((setterPayload.at($data1, 0) | 2) & 255 & 255, 0);
          break;
      }
      switch ($noDVIStatusType1) {
        case DisplayModeTypeEnum.BlackScreen:
          $data1.writeUInt8(setterPayload.at($data1, 0) & 255, 0);
          break;
        case DisplayModeTypeEnum.LastFrame:
          $data1.writeUInt8((setterPayload.at($data1, 0) | 4) & 255 & 255, 0);
          break;
        case DisplayModeTypeEnum.ShowLogo:
          $data1.writeUInt8((setterPayload.at($data1, 0) | 8) & 255 & 255, 0);
          break;
      }
      if ($data1 === null) throw new RangeError('Invalid MakeDisplayModeBytes argument');
      return $data1;
    })(offLineStatusType, noDVIStatusType);
    let num: number = (AddressMapping.ShowLastFrameWhenCableNotConectedAddr >>> 16) & 65535;
    let num2: number = AddressMapping.ShowLastFrameWhenCableNotConectedAddr & 65535;
    if (data.length !== AddressMapping.ShowLastFrameWhenCableNotConectedOccupancy)
      throw new RangeError('Invalid payload length');
    const req = new Request(data, bBroadcast, 'SetDisplayModeWhenNoSignal');
    req.destination = addr;
    req.deviceType = 1 & 255;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #14996
  async ReadABCDCode(addr: number, portAddr: number, scanBoardAddr: number): Promise<Buffer> {
    const req = new Request(AddressMapping.ABCDCodeOccupancy, 'ReadABCDCode');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ABCDCodeAddr;
    return (await this.connection.send(req)).data;
  }
  // #15025
  async SetABCDCode(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    aBCDCode: number[] | Buffer,
  ): Promise<void> {
    if (aBCDCode.length !== (Math.imul(AddressMapping.ABCDCodeOccupancy, 2) | 0)) {
      throw new RangeError('Invalid request arguments');
    }
    let array: Buffer | null = Buffer.alloc(AddressMapping.ABCDCodeOccupancy);
    for (let i = 0; i < AddressMapping.ABCDCodeOccupancy; i++) {
      array.writeUInt8(
        (((setterPayload.at(aBCDCode, Math.imul(i, 2) | 0) & 15) +
          ((setterPayload.at(aBCDCode, ((Math.imul(i, 2) | 0) + 1) | 0) & 15) << 4)) |
          0) &
          255 &
          255,
        i,
      );
    }
    let num: number = (AddressMapping.ABCDCodeAddr >>> 16) & 65535;
    let num2: number = AddressMapping.ABCDCodeAddr & 65535;
    if (array.length !== AddressMapping.ABCDCodeOccupancy)
      throw new RangeError('Invalid payload length');
    const req = new Request(array, bBroadcast, 'SetABCDCode');
    req.destination = addr;
    req.deviceType = 1 & 255;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #15043
  async ReadLineBias(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.LineBiasOccupancy, 'ReadLineBias');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.LineBiasAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #15063
  async SetLineBias(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    lineBias: number,
  ): Promise<void> {
    const $data = encodeUIntLE(lineBias, AddressMapping.LineBiasOccupancy);
    const req = new Request($data, bBroadcast, 'SetLineBias');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.LineBiasAddr;
    await this.connection.send(req);
  }
  // #15073
  async ReadRgbCode(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.RgbCodeOccupancy, 'ReadRgbCode');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.RgbCodeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #15100
  async SetRgbCode(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    red: number,
    green: number,
    blue: number,
    virtualRed: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      red | (green << 2) | (blue << 4) | (virtualRed << 6),
      AddressMapping.RgbCodeOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetRgbCode');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.RgbCodeAddr;
    await this.connection.send(req);
  }
  // #15111
  async SetRgbCodeCbb(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    red: number,
    green: number,
    blue: number,
    virtualRed: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      red | (green << 2) | (blue << 4) | (virtualRed << 6),
      AddressMapping.RgbCodeOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetRgbCodeCbb');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = 33556606;
    await this.connection.send(req);
  }
  // #15122
  async ReadRgain(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.RgainOccupancy, 'ReadRgain');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.RgainAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #15142
  async SetRgain(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    rgain: number,
  ): Promise<void> {
    const $data = encodeUIntLE(rgain, AddressMapping.RgainOccupancy);
    const req = new Request($data, bBroadcast, 'SetRgain');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.RgainAddr;
    await this.connection.send(req);
  }
  // #15152
  async ReadGgain(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.GgainOccupancy, 'ReadGgain');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GgainAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #15172
  async SetGgain(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    ggain: number,
  ): Promise<void> {
    const $data = encodeUIntLE(ggain, AddressMapping.GgainOccupancy);
    const req = new Request($data, bBroadcast, 'SetGgain');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GgainAddr;
    await this.connection.send(req);
  }
  // #15182
  async ReadBgain(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.BgainOccupancy, 'ReadBgain');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.BgainAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #15202
  async SetBgain(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    bgain: number,
  ): Promise<void> {
    const $data = encodeUIntLE(bgain, AddressMapping.BgainOccupancy);
    const req = new Request($data, bBroadcast, 'SetBgain');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.BgainAddr;
    await this.connection.send(req);
  }
  // #15212
  async ReadVRgain(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.VRgainOccupancy, 'ReadVRgain');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.VRgainAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #15232
  async SetVRgain(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    vRgain: number,
  ): Promise<void> {
    const $data = encodeUIntLE(vRgain, AddressMapping.VRgainOccupancy);
    const req = new Request($data, bBroadcast, 'SetVRgain');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.VRgainAddr;
    await this.connection.send(req);
  }
  // #15242
  async ReadThreshold(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.ThresholdOccupancy, 'ReadThreshold');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ThresholdAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #15262
  async SetThreshold(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    threshold: number,
  ): Promise<void> {
    const $data = encodeUIntLE(threshold, AddressMapping.ThresholdOccupancy);
    const req = new Request($data, bBroadcast, 'SetThreshold');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ThresholdAddr;
    await this.connection.send(req);
  }
  // #15272
  async ReadSymmetricalOutputMode(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.SymmetricalOutputModeOccupancy,
      'ReadSymmetricalOutputMode',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SymmetricalOutputModeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #15292
  async SetSymmetricalOutputMode(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    outPutMode: number,
  ): Promise<void> {
    const $data = encodeUIntLE(outPutMode, AddressMapping.SymmetricalOutputModeOccupancy);
    const req = new Request($data, bBroadcast, 'SetSymmetricalOutputMode');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SymmetricalOutputModeAddr;
    await this.connection.send(req);
  }
  // #15302
  async ReadColorMatrix(addr: number, portAddr: number, scanBoardAddr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.ColorMatrixOccupancy * AddressMapping.ColorMatrixNum,
      'ReadColorMatrix',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ColorMatrixAddr;
    return (await this.connection.send(req)).data;
  }
  // #15331
  async SetColorMatrix(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    colorMatrix: Array<number>,
  ): Promise<void> {
    if (colorMatrix === null) {
      throw new RangeError('Invalid request arguments');
    }
    let array: Buffer | null = Buffer.alloc(
      Math.imul(AddressMapping.ColorMatrixOccupancy, AddressMapping.ColorMatrixNum) | 0,
    );
    for (let i = 0; i < AddressMapping.ColorMatrixNum; i++) {
      array.writeUInt8(setterPayload.at(colorMatrix, i) & 255 & 255, Math.imul(2, i) | 0);
      array.writeUInt8(
        (setterPayload.at(colorMatrix, i) >> 8) & 255 & 255,
        ((Math.imul(2, i) | 0) + 1) | 0,
      );
    }
    let num: number = (AddressMapping.ColorMatrixAddr >>> 16) & 65535;
    let num2: number = AddressMapping.ColorMatrixAddr & 65535;
    if (
      array.length !==
      (Math.imul(AddressMapping.ColorMatrixOccupancy, AddressMapping.ColorMatrixNum) | 0)
    )
      throw new RangeError('Invalid payload length');
    const req = new Request(array, bBroadcast, 'SetColorMatrix');
    req.destination = addr;
    req.deviceType = 1 & 255;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #15350
  async ReadStartPositionOfDataGroup(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.StartPositionOfDataGroupOccupancy * AddressMapping.StartPositionOfDataGroupNum,
      'ReadStartPositionOfDataGroup',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.StartPositionOfDataGroupAddr;
    return (await this.connection.send(req)).data;
  }
  // #15376
  async SetStartPositionOfDataGroup(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    startPositionOfDataGroup: number[] | Buffer,
  ): Promise<void> {
    if (
      startPositionOfDataGroup.length !==
      AddressMapping.StartPositionOfDataGroupOccupancy * AddressMapping.StartPositionOfDataGroupNum
    )
      throw new TypeError(`Invalid buffer size: ${startPositionOfDataGroup.length}`);
    const req = new Request(startPositionOfDataGroup, bBroadcast, 'SetStartPositionOfDataGroup');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.StartPositionOfDataGroupAddr;
    await this.connection.send(req);
  }
  // #15389
  async ReadCabinetSerialNum(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.CabinetSerialNumOccupancy, 'ReadCabinetSerialNum');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.CabinetSerialNumAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #15409
  async SetvCabinetSerialNum(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    cabinetSerialNum: number,
  ): Promise<void> {
    const $data = encodeUIntLE(cabinetSerialNum, AddressMapping.CabinetSerialNumOccupancy);
    const req = new Request($data, bBroadcast, 'SetvCabinetSerialNum');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.CabinetSerialNumAddr;
    await this.connection.send(req);
  }
  // #15419
  async ReadConfigRegister(addr: number, portAddr: number, scanBoardAddr: number): Promise<Buffer> {
    const req = new Request(AddressMapping.ReadConfigRegisterOccupancy, 'ReadConfigRegister');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ReadConfigRegisterAddr;
    return (await this.connection.send(req)).data;
  }
  // #15439
  async ReadMbi5042GrayEnhanced(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.Mbi5042GrayEnhancedOccupancy, 'ReadMbi5042GrayEnhanced');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Mbi5042GrayEnhancedAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #15462
  async SetMbi5042GrayEnhanced(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    isEnable: boolean,
  ): Promise<void> {
    const req = new Request(isEnable ? [5] : [255], bBroadcast, 'SetMbi5042GrayEnhanced');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Mbi5042GrayEnhancedAddr;
    await this.connection.send(req);
  }
  // #15480
  async ReadNoCorrectionThreshold(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.NoCorrectionThresholdOccupancy,
      'ReadNoCorrectionThreshold',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.NoCorrectionThresholdAddr;
    return (await this.connection.send(req)).data;
  }
  // #15505
  async SetNoCorrectionThreshold(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    threshold: Array<number>,
  ): Promise<void> {
    if (threshold === null || threshold.length === 0) {
      throw new RangeError('Invalid request arguments');
    }
    let array: Buffer | null = Buffer.alloc(AddressMapping.NoCorrectionThresholdOccupancy);
    let num: number;
    for (let i = 0; i < threshold.length; i++) {
      num = 0;
      for (let j = 0; j < AddressMapping.OneNoCorrectionThresholdOccupancy; j++) {
        array.writeUInt8(
          (setterPayload.at(threshold, i) >> num) & 255 & 255,
          ((Math.imul(i, AddressMapping.OneNoCorrectionThresholdOccupancy) | 0) + j) | 0,
        );
        num = (num + 8) | 0;
      }
    }
    let num2: number = (AddressMapping.NoCorrectionThresholdAddr >>> 16) & 65535;
    let num3: number = AddressMapping.NoCorrectionThresholdAddr & 65535;
    if (array.length !== AddressMapping.NoCorrectionThresholdOccupancy)
      throw new RangeError('Invalid payload length');
    const req = new Request(array, bBroadcast, 'SetNoCorrectionThreshold');
    req.destination = addr;
    req.deviceType = 1 & 255;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num2 * 65536 + num3;
    await this.connection.send(req);
  }
  // #15529
  async ReadNoCorrectionAttenuation(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.NoCorrectionAttenuationOccupancy,
      'ReadNoCorrectionAttenuation',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.NoCorrectionAttenuationAddr;
    return (await this.connection.send(req)).data;
  }
  // #15554
  async SetNoCorrectionAttenuation(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    attenuation: Array<number>,
  ): Promise<void> {
    if (attenuation === null || attenuation.length === 0) {
      throw new RangeError('Invalid request arguments');
    }
    let array: Buffer | null = Buffer.alloc(AddressMapping.NoCorrectionAttenuationOccupancy);
    let num: number;
    for (let i = 0; i < attenuation.length; i++) {
      num = 0;
      for (let j = 0; j < AddressMapping.OneNoCorrectionAttenuationOccupancy; j++) {
        array.writeUInt8(
          (setterPayload.at(attenuation, i) >> num) & 255 & 255,
          ((Math.imul(i, AddressMapping.OneNoCorrectionAttenuationOccupancy) | 0) + j) | 0,
        );
        num = (num + 8) | 0;
      }
    }
    let num2: number = (AddressMapping.NoCorrectionAttenuationAddr >>> 16) & 65535;
    let num3: number = AddressMapping.NoCorrectionAttenuationAddr & 65535;
    if (array.length !== AddressMapping.NoCorrectionAttenuationOccupancy)
      throw new RangeError('Invalid payload length');
    const req = new Request(array, bBroadcast, 'SetNoCorrectionAttenuation');
    req.destination = addr;
    req.deviceType = 1 & 255;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num2 * 65536 + num3;
    await this.connection.send(req);
  }
  // #15578
  async ReadCtrlEndPoint(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.CtrlEndPointOccupancy, 'ReadCtrlEndPoint');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.CtrlEndPointAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #15598
  async SetCtrlEndPoint(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    ctrlEndPoint: number,
  ): Promise<void> {
    const $data = encodeUIntLE(ctrlEndPoint, AddressMapping.CtrlEndPointOccupancy);
    const req = new Request($data, bBroadcast, 'SetCtrlEndPoint');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.CtrlEndPointAddr;
    await this.connection.send(req);
  }
  // #15608
  async ReadLocalStartX(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.LocalStartXOccupancy, 'ReadLocalStartX');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.LocalStartXAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #15628
  async ReadLocalStartY(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.LocalStartYOccupancy, 'ReadLocalStartY');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.LocalStartYAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #15648
  async ReadNewOERamEnable(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.NewOERamEnableOccupancy, 'ReadNewOERamEnable');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.NewOERamEnableAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #15668
  async SetNewOERamEnable(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    newOERamEnable: number,
  ): Promise<void> {
    const $data = encodeUIntLE(newOERamEnable, AddressMapping.NewOERamEnableOccupancy);
    const req = new Request($data, bBroadcast, 'SetNewOERamEnable');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.NewOERamEnableAddr;
    await this.connection.send(req);
  }
  // #15701
  async SetNewOERamEnable_1(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    newOERamEnable: boolean,
    lowGrayQuery: LowGrayQueryModeEnum,
  ): Promise<void> {
    let array: Buffer | null = Buffer.alloc(AddressMapping.NewOERamEnableOccupancy);
    if (newOERamEnable) {
      array.writeUInt8(setterPayload.at(array, 0) & 2 & 255 & 255, 0);
    } else {
      array.writeUInt8(setterPayload.at(array, 0) & 0 & 255 & 255, 0);
    }
    if (lowGrayQuery === LowGrayQueryModeEnum.GrayEnhance7) {
      array.writeUInt8((setterPayload.at(array, 0) | 16) & 255 & 255, 0);
    } else {
      array.writeUInt8(setterPayload.at(array, 0) & 255, 0);
    }
    let num: number = (AddressMapping.NewOERamEnableAddr >>> 16) & 65535;
    let num2: number = AddressMapping.NewOERamEnableAddr & 65535;
    if (array.length !== AddressMapping.NewOERamEnableOccupancy)
      throw new RangeError('Invalid payload length');
    const req = new Request(array, bBroadcast, 'SetNewOERamEnable_1');
    req.destination = addr;
    req.deviceType = 1 & 255;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #15727
  async ReadLowGrayCompensation(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.LowGrayCompensationOccupancy, 'ReadLowGrayCompensation');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.LowGrayCompensationAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #15747
  async SetLowGrayCompensation(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    lowGrayCpt: number,
  ): Promise<void> {
    const $data = encodeUIntLE(lowGrayCpt, AddressMapping.LowGrayCompensationOccupancy);
    const req = new Request($data, bBroadcast, 'SetLowGrayCompensation');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.LowGrayCompensationAddr;
    await this.connection.send(req);
  }
  // #15757
  async ReadAddrExtend(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.AddrExtendOccupancy, 'ReadAddrExtend');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.AddrExtendAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #15777
  async SetAddrExtend(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    addrExtend: number,
  ): Promise<void> {
    const $data = encodeUIntLE(addrExtend, AddressMapping.AddrExtendOccupancy);
    const req = new Request($data, bBroadcast, 'SetAddrExtend');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.AddrExtendAddr;
    await this.connection.send(req);
  }
  // #15787
  async ReadTwentyDataGroup(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.TwentyDataGroupOccupancy, 'ReadTwentyDataGroup');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.TwentyDataGroupAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #15810
  async SetTwentyDataGroup(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    isEanbleTwentyDataGroup: boolean,
  ): Promise<void> {
    const req = new Request(isEanbleTwentyDataGroup ? [5] : [0], bBroadcast, 'SetTwentyDataGroup');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.TwentyDataGroupAddr;
    await this.connection.send(req);
  }
  // #15828
  async ReadGroupSwapEn(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.GroupSwapEnOccupancy, 'ReadGroupSwapEn');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GroupSwapEnAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #15851
  async SetGroupSwapEn(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    isEnableGroupSwapEn: boolean,
  ): Promise<void> {
    const req = new Request(isEnableGroupSwapEn ? [5] : [0], bBroadcast, 'SetGroupSwapEn');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GroupSwapEnAddr;
    await this.connection.send(req);
  }
  // #15869
  async ReadGroupSwapInfo(addr: number, portAddr: number, scanBoardAddr: number): Promise<Buffer> {
    const req = new Request(AddressMapping.GroupSwapInfoOccupancy, 'ReadGroupSwapInfo');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GroupSwapInfoAddr;
    return (await this.connection.send(req)).data;
  }
  // #15889
  async SetGroupSwapInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    groupSwapInfo: number[] | Buffer,
  ): Promise<void> {
    if (groupSwapInfo.length !== AddressMapping.GroupSwapInfoOccupancy)
      throw new TypeError(`Invalid buffer size: ${groupSwapInfo.length}`);
    const req = new Request(groupSwapInfo, bBroadcast, 'SetGroupSwapInfo');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GroupSwapInfoAddr;
    await this.connection.send(req);
  }
  // #15898
  async ReadSerialColorNum(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.SerialColorNumOccupancy, 'ReadSerialColorNum');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SerialColorNumAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #15918
  async SetSerialColorNum(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    serialColorNum: number,
  ): Promise<void> {
    const $data = encodeUIntLE(serialColorNum, AddressMapping.SerialColorNumOccupancy);
    const req = new Request($data, bBroadcast, 'SetSerialColorNum');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SerialColorNumAddr;
    await this.connection.send(req);
  }
  // #15928
  async ReadSerialDotsNumPerColor(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.SerialDotsNumPerColorOccupancy,
      'ReadSerialDotsNumPerColor',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SerialDotsNumPerColorAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #15948
  async SetSerialDotsNumPerColor(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    serialDotsNumPerColor: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      serialDotsNumPerColor,
      AddressMapping.SerialDotsNumPerColorOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetSerialDotsNumPerColor');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SerialDotsNumPerColorAddr;
    await this.connection.send(req);
  }
  // #15958
  async ReadSerialRGBCode(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.SerialRGBCodeOccupancy, 'ReadSerialRGBCode');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SerialRGBCodeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #15985
  async SetSerialRGBCode(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    red: number,
    green: number,
    blue: number,
    virtualRed: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      red | (green << 2) | (blue << 4) | (virtualRed << 6),
      AddressMapping.SerialRGBCodeOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetSerialRGBCode');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SerialRGBCodeAddr;
    await this.connection.send(req);
  }
  // #15996
  async ReadTVCardDVI0Width(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.TVCardDVI0WidthOccupancy, 'ReadTVCardDVI0Width');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.TVCardDVI0WidthAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #16016
  async SetTVCardDVI0Width(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    dviWidth: number,
  ): Promise<void> {
    const $data = encodeUIntLE(dviWidth, AddressMapping.TVCardDVI0WidthOccupancy);
    const req = new Request($data, bBroadcast, 'SetTVCardDVI0Width');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.TVCardDVI0WidthAddr;
    await this.connection.send(req);
  }
  // #16026
  async ReadTVCardDVI0Height(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.TVCardDVI0HeightOccupancy, 'ReadTVCardDVI0Height');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.TVCardDVI0HeightAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #16046
  async SetTVCardDVI0Height(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    dviHeight: number,
  ): Promise<void> {
    const $data = encodeUIntLE(dviHeight, AddressMapping.TVCardDVI0HeightOccupancy);
    const req = new Request($data, bBroadcast, 'SetTVCardDVI0Height');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.TVCardDVI0HeightAddr;
    await this.connection.send(req);
  }
  // #16056
  async ReadTVCardDVI0OffsetX(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.TVCardDVI0OffsetXOccupancy, 'ReadTVCardDVI0OffsetX');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.TVCardDVI0OffsetXAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #16076
  async SetTVCardDVI0OffsetX(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    dviOffsetX: number,
  ): Promise<void> {
    const $data = encodeUIntLE(dviOffsetX, AddressMapping.TVCardDVI0OffsetXOccupancy);
    const req = new Request($data, bBroadcast, 'SetTVCardDVI0OffsetX');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.TVCardDVI0OffsetXAddr;
    await this.connection.send(req);
  }
  // #16086
  async ReadTVCardDVI0OffsetY(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.TVCardDVI0OffsetYOccupancy, 'ReadTVCardDVI0OffsetY');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.TVCardDVI0OffsetYAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #16106
  async SetTVCardDVI0OffsetY(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    dviOffsetY: number,
  ): Promise<void> {
    const $data = encodeUIntLE(dviOffsetY, AddressMapping.TVCardDVI0OffsetYOccupancy);
    const req = new Request($data, bBroadcast, 'SetTVCardDVI0OffsetY');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.TVCardDVI0OffsetYAddr;
    await this.connection.send(req);
  }
  // #16116
  async ReadLogicShiftUnitNumPerSubField(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.LogicShiftUnitNumPerSubFieldOccupancy,
      'ReadLogicShiftUnitNumPerSubField',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.LogicShiftUnitNumPerSubFieldAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #16136
  async SetLogicShiftUnitNumPerSubField(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    ShiftUnitNum: number,
  ): Promise<void> {
    const $data = encodeUIntLE(ShiftUnitNum, AddressMapping.LogicShiftUnitNumPerSubFieldOccupancy);
    const req = new Request($data, bBroadcast, 'SetLogicShiftUnitNumPerSubField');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.LogicShiftUnitNumPerSubFieldAddr;
    await this.connection.send(req);
  }
  // #16146
  async ReadDviEncyptEn(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.DviEncyptEnOccupancy, 'ReadDviEncyptEn');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DviEncyptEnAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #16169
  async SetDviEncyptEn(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    isDviEncypt: boolean,
  ): Promise<void> {
    const req = new Request(isDviEncypt ? [5] : [255], bBroadcast, 'SetDviEncyptEn');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DviEncyptEnAddr;
    await this.connection.send(req);
  }
  // #16187
  async ReadPCMacAddr(addr: number, portAddr: number, scanBoardAddr: number): Promise<Buffer> {
    const req = new Request(AddressMapping.PCMacAddrOccupancy, 'ReadPCMacAddr');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.PCMacAddrAddr;
    return (await this.connection.send(req)).data;
  }
  // #16208
  async SetPCMacAddr(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    sendCardSn: number[] | Buffer,
  ): Promise<void> {
    if (sendCardSn.length !== AddressMapping.PCMacAddrOccupancy)
      throw new TypeError(`Invalid buffer size: ${sendCardSn.length}`);
    const req = new Request(sendCardSn, bBroadcast, 'SetPCMacAddr');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.PCMacAddrAddr;
    await this.connection.send(req);
  }
  // #16217
  async SetDVIEncryptAllInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    isDviEncypt: boolean,
    sendCardSn: number[] | Buffer,
  ): Promise<void> {
    let array: Buffer | null = Buffer.alloc(AddressMapping.DVIEncryptAllInfoOccupancy);
    let num: number =
      ((AddressMapping.DviEncyptEnAddr - AddressMapping.DVIEncryptAllInfoAddr) >>> 0) | 0;
    if (isDviEncypt) {
      array.writeUInt8(5 & 255, num);
    } else {
      array.writeUInt8(255 & 255, num);
    }
    num = ((AddressMapping.PCMacAddrAddr - AddressMapping.DVIEncryptAllInfoAddr) >>> 0) | 0;
    setterPayload.copy(sendCardSn, 0, array, num, AddressMapping.PCMacAddrOccupancy);
    let num2: number = (AddressMapping.DVIEncryptAllInfoAddr >>> 16) & 65535;
    let num3: number = AddressMapping.DVIEncryptAllInfoAddr & 65535;
    if (array.length !== AddressMapping.DVIEncryptAllInfoOccupancy)
      throw new RangeError('Invalid payload length');
    const req = new Request(array, bBroadcast, 'SetDVIEncryptAllInfo');
    req.destination = addr;
    req.deviceType = 1 & 255;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num2 * 65536 + num3;
    await this.connection.send(req);
  }
  // #16238
  async ResetDVIEncryptAllInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
  ): Promise<void> {
    let array: Buffer | null = Buffer.alloc(AddressMapping.DVIEncryptAllInfoOccupancy);
    for (let i = 0; i < AddressMapping.DVIEncryptAllInfoOccupancy; i++) {
      array.writeUInt8(255 & 255, i);
    }
    let num: number = (AddressMapping.DVIEncryptAllInfoAddr >>> 16) & 65535;
    let num2: number = AddressMapping.DVIEncryptAllInfoAddr & 65535;
    if (array.length !== AddressMapping.DVIEncryptAllInfoOccupancy)
      throw new RangeError('Invalid payload length');
    const req = new Request(array, bBroadcast, 'ResetDVIEncryptAllInfo');
    req.destination = addr;
    req.deviceType = 1 & 255;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #16252
  async ReadKillMode(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.KillModeOccupancy, 'ReadKillMode');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.KillModeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #16272
  async SetKillMode(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    killMode: number,
  ): Promise<void> {
    const $data = encodeUIntLE(killMode, AddressMapping.KillModeOccupancy);
    const req = new Request($data, bBroadcast, 'SetKillMode');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.KillModeAddr;
    await this.connection.send(req);
  }
  // #16282
  async SetRcfgxKillMode(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    killMode: number,
  ): Promise<void> {
    const $data = encodeUIntLE(killMode, AddressMapping.RcfgxKillModeOccupancy);
    const req = new Request($data, bBroadcast, 'SetRcfgxKillMode');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.RcfgxKillModeAddr;
    await this.connection.send(req);
  }
  // #16292
  async ReadSelfTestMode(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.SelfTestModeOccupancy, 'ReadSelfTestMode');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SelfTestModeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #16319
  async SetSelfTestMode(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    selfTestMode: TestModeEnum,
  ): Promise<void> {
    const $data = encodeUIntLE(selfTestMode, AddressMapping.SelfTestModeOccupancy);
    const req = new Request($data, bBroadcast, 'SetSelfTestMode');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SelfTestModeAddr;
    await this.connection.send(req);
  }
  // #16330
  async ReadLockMode(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.LockModeOccupancy, 'ReadLockMode');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.LockModeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #16350
  async SetLockMode(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    lockMode: number,
  ): Promise<void> {
    const $data = encodeUIntLE(lockMode, AddressMapping.LockModeOccupancy);
    const req = new Request($data, bBroadcast, 'SetLockMode');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.LockModeAddr;
    await this.connection.send(req);
  }
  // #16361
  async SetTemprature(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    tem: number,
  ): Promise<void> {
    const $data = encodeUIntLE(tem, AddressMapping.TempratureOccupancy);
    const req = new Request($data, bBroadcast, 'SetTemprature');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.TempratureAddr;
    await this.connection.send(req);
  }
  // #16372
  async ReadTemprature(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.TempratureOccupancy, 'ReadTemprature');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.TempratureAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #16392
  async Set5pinControlLight(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    tem: number,
  ): Promise<void> {
    const $data = encodeUIntLE(tem, AddressMapping.ControlLightOccupancy);
    const req = new Request($data, bBroadcast, 'Set5pinControlLight');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ControlLightAddr;
    await this.connection.send(req);
  }
  // #16403
  async Read5pinControlLight(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.ControlLightOccupancy, 'Read5pinControlLight');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ControlLightAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #16423
  async ReadScreenEncrypt(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.ScreenEncryptedOccupancy, 'ReadScreenEncrypt');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScreenEncryptedAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #16443
  async ReadSmartSetMode(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.SmartSetModeOccupancy, 'ReadSmartSetMode');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SmartSetModeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #16469
  async SetSmartSetMode(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    smartMode: SmartSetModeEnum,
  ): Promise<void> {
    const $data = encodeUIntLE(smartMode, AddressMapping.SmartSetModeOccupancy);
    const req = new Request($data, bBroadcast, 'SetSmartSetMode');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SmartSetModeAddr;
    await this.connection.send(req);
  }
  // #16480
  async SetSmartSetMode_1(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    smartMode: number,
  ): Promise<void> {
    const $data = encodeUIntLE(smartMode, AddressMapping.SmartSetModeOccupancy);
    const req = new Request($data, bBroadcast, 'SetSmartSetMode_1');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SmartSetModeAddr;
    await this.connection.send(req);
  }
  // #16491
  async ReadAverMatrix(addr: number, portAddr: number, scanBoardAddr: number): Promise<Buffer> {
    const req = new Request(AddressMapping.AverMatrixOccupancy, 'ReadAverMatrix');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.AverMatrixAddr;
    return (await this.connection.send(req)).data;
  }
  // #16511
  async ReadColorAdjustEnable(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.ColorAdjustEnableOccupancy, 'ReadColorAdjustEnable');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ColorAdjustEnableAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #16534
  async SetColorAdjustEnable(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    isEnable: boolean,
  ): Promise<void> {
    const req = new Request(isEnable ? [2] : [255], bBroadcast, 'SetColorAdjustEnable');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ColorAdjustEnableAddr;
    await this.connection.send(req);
  }
  // #16553
  async ReadAdjustMatrixAndEnable(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.ColorAdjustEnableOccupancy, 'ReadAdjustMatrixAndEnable');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ColorAdjustMatrixAndEnableAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #16579
  async SetColorAdjustMatrixAndEnable(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    isEnable: boolean,
    colorMatrix: number[] | Buffer,
  ): Promise<void> {
    let colorAdjustMatrixAndEnableOccupancy: number =
      AddressMapping.ColorAdjustMatrixAndEnableOccupancy;
    let array: Buffer | null = Buffer.alloc(colorAdjustMatrixAndEnableOccupancy);
    if (isEnable) {
      array.writeUInt8(2 & 255, 0);
    } else {
      array.writeUInt8(255 & 255, 0);
    }
    setterPayload.copy(colorMatrix, 0, array, 1, colorMatrix.length);
    let num: number = (AddressMapping.ColorAdjustMatrixAndEnableAddr >>> 16) & 65535;
    let num2: number = AddressMapping.ColorAdjustMatrixAndEnableAddr & 65535;
    if (array.length !== colorAdjustMatrixAndEnableOccupancy)
      throw new RangeError('Invalid payload length');
    const req = new Request(array, bBroadcast, 'SetColorAdjustMatrixAndEnable');
    req.destination = addr;
    req.deviceType = 1 & 255;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #16599
  async SetColorAdjustMatrixAndEnableNew(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    isEnable: boolean,
  ): Promise<void> {
    const req = new Request(isEnable ? [4] : [0], bBroadcast, 'SetColorAdjustMatrixAndEnableNew');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ColorAdjustMatrixAndEnableAddr;
    await this.connection.send(req);
  }
  // #16613
  async SetColorAdjustMatrixAndDataNew(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    byteData: number,
  ): Promise<void> {
    const req = new Request([byteData], bBroadcast, 'SetColorAdjustMatrixAndDataNew');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ColorAdjustMatrixAndEnableAddr;
    await this.connection.send(req);
  }
  // #16623
  async ReadScaleInfo(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.ScaleInfoOccupancy, 'ReadScaleInfo');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScaleInfoAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #16643
  async SetScaleInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    scaleInfo: number,
  ): Promise<void> {
    const $data = encodeUIntLE(scaleInfo, AddressMapping.ScaleInfoOccupancy);
    const req = new Request($data, bBroadcast, 'SetScaleInfo');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScaleInfoAddr;
    await this.connection.send(req);
  }
  // #16653
  async SetNcpInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
  ): Promise<void> {
    const req = new Request([92], bBroadcast, 'SetNcpInfo');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.NcpCabinetInfoAddr;
    await this.connection.send(req);
  }
  // #16663
  async SetScanerDirectModeEnable(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    broadcast: boolean,
    enable: boolean,
  ): Promise<void> {
    const req = new Request(enable ? [5] : [0], broadcast, 'SetScanerDirectModeEnable');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannderDirectModeEnableAddr;
    await this.connection.send(req);
  }
  // #16681
  async ReadScanerDirectModeEnable(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.ScannerDirectModeEnableOccupancy,
      'ReadScanerDirectModeEnable',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannderDirectModeEnableAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #16704
  async ReadTotalLightCdfRes(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.TotalLightCdfResOccupancy, 'ReadTotalLightCdfRes');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.TotalLightCdfResAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #16724
  async SetTotalLightCdfRes(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    totalLightCdfRes: number,
  ): Promise<void> {
    const $data = encodeUIntLE(totalLightCdfRes, AddressMapping.TotalLightCdfResOccupancy);
    const req = new Request($data, bBroadcast, 'SetTotalLightCdfRes');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.TotalLightCdfResAddr;
    await this.connection.send(req);
  }
  // #16776
  async ReadModuleScanSequenceInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Module_ScanSequenceInfoOccupancy,
      'ReadModuleScanSequenceInfo',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Module_ScanSequenceInfoAddr;
    return (await this.connection.send(req)).data;
  }
  // #16785
  async SetModuleScanSequenceInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    scanSequenceInfo: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(scanSequenceInfo, bBroadcast, 'SetModuleScanSequenceInfo');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Module_ScanSequenceInfoAddr;
    await this.connection.send(req);
  }
  // #16794
  async ReadScannerFunctionConfig(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.ScanBoardFunctionConfigOccupancy,
      'ReadScannerFunctionConfig',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScanBoardFunctionConfigAddr;
    return (await this.connection.send(req)).data;
  }
  // #16825
  async SetSender_ModuleFileData(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    curPackIndex: number,
    max_OnePackLen: number,
    fileBytes: number[] | Buffer,
  ): Promise<void> {
    let array: Buffer | null;
    let num: number = Math.imul(curPackIndex, max_OnePackLen) | 0;
    if (num >= fileBytes.length) {
      throw new RangeError('Invalid request arguments');
    }
    let num2: number = (AddressMapping.Module_McuProgramLengthAddr + num) >>> 0;
    let num3: number = (num2 >>> 16) & 65535;
    let num4: number = num2 & 65535;
    if (((num + max_OnePackLen) | 0) <= fileBytes.length) {
      array = Buffer.alloc(max_OnePackLen);
      setterPayload.copy(fileBytes, num, array, 0, max_OnePackLen);
    } else {
      array = Buffer.alloc((fileBytes.length - num) | 0);
      setterPayload.copy(fileBytes, num, array, 0, array.length);
    }
    const req = new Request(array, bBroadcast, 'SetSender_ModuleFileData');
    req.destination = addr;
    req.deviceType = 1 & 255;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num3 * 65536 + num4;
    await this.connection.send(req);
  }
  // #16851
  async ReadModule_McuProgramLength(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.Scanner_McuProgramLengthOccupancy,
      'ReadModule_McuProgramLength',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Module_McuProgramLengthAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #16871
  async ReadModule_McuProgramEdition(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.Module_McuProgramEditionOccupancy,
      'ReadModule_McuProgramEdition',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Module_McuProgramEditionAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #16891
  async ReadModule_McuProgramRemarks(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Module_McuProgramRemarksOccupancy,
      'ReadModule_McuProgramRemarks',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Module_McuProgramRemarksAddr;
    return (await this.connection.send(req)).data;
  }
  // #17013
  async SetRedGammaTableData(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
    is22Bit: boolean,
  ): Promise<void> {
    let num: number = (AddressMapping.RedGammaTableAddr >>> 16) & 65535;
    let num2: number = AddressMapping.RedGammaTableAddr & 65535;
    if (is22Bit) {
      num = (AddressMapping.RedGammaTableAddr_22bit >>> 16) & 65535;
      num2 = AddressMapping.RedGammaTableAddr_22bit & 65535;
    }
    const req = new Request(data, bBroadcast, 'SetRedGammaTableData');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #17174
  async SetExtendRedGammaTableData(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
    is22Bit: boolean,
  ): Promise<void> {
    let num: number = (AddressMapping.ExtendRedGammaTableAddr >>> 16) & 65535;
    let num2: number = AddressMapping.ExtendRedGammaTableAddr & 65535;
    if (is22Bit) {
      num = (AddressMapping.ExtendRedGammaTableAddr_22bit >>> 16) & 65535;
      num2 = AddressMapping.ExtendRedGammaTableAddr_22bit & 65535;
    }
    const req = new Request(data, bBroadcast, 'SetExtendRedGammaTableData');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  SetByteOETable = (): void => {
    throw new TypeError('Not implemented');
  };
  // #17438
  async WriteCorrectionDataToScan(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
    length: number,
    registerAddr: number,
  ): Promise<void> {
    if (data.length !== length) throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'WriteCorrectionDataToScan');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = registerAddr;
    await this.connection.send(req);
  }
  // #17447
  async ReadCorrectionDataToScan(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    readLength: number,
    registerAddr: number,
  ): Promise<Buffer> {
    const req = new Request(readLength, 'ReadCorrectionDataToScan');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = registerAddr;
    return (await this.connection.send(req)).data;
  }
  // #17472
  async WriteSwitchCommand(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    isOpen: boolean,
    bBroadcast: boolean,
  ): Promise<void> {
    let array: Buffer | null;
    array = !isOpen ? Buffer.from([27]) : Buffer.from([26]);
    let num: number = (AddressMapping.SwitchAddr >>> 16) & 65535;
    let num2: number = AddressMapping.SwitchAddr & 65535;
    if (array.length !== AddressMapping.SwitchOccupancy)
      throw new RangeError('Invalid payload length');
    const req = new Request(array, bBroadcast, 'WriteSwitchCommand');
    req.destination = addr;
    req.deviceType = 1 & 255;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #17483
  async ReadScanerBurningProgramPackage(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    readLength: number,
    burrnPackType?: BurrnPackTypeEnum,
  ): Promise<Buffer> {
    let num: number = 0;
    let num2: number = 0;
    switch (burrnPackType) {
      case BurrnPackTypeEnum.FPGA:
        num = (AddressMapping.BurningProgramFPGAPackageAddr >>> 16) & 65535;
        num2 = AddressMapping.BurningProgramFPGAPackageAddr & 65535;
        break;
      case BurrnPackTypeEnum.MCU:
        num = (AddressMapping.BurningProgramMCUPackageAddr >>> 16) & 65535;
        num2 = AddressMapping.BurningProgramMCUPackageAddr & 65535;
        break;
    }
    const req = new Request(readLength, 'ReadScanerBurningProgramPackage');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    return (await this.connection.send(req)).data;
  }
  // #17572
  async ReadScanner_FPGAProgramLength(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.Scanner_FPGAProgramLengthOccupancy,
      'ReadScanner_FPGAProgramLength',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_FPGAProgramLengthAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #17592
  async SetScanner_FPGAProgramLength(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    scanner_FPGAProgramLength: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      scanner_FPGAProgramLength,
      AddressMapping.Scanner_FPGAProgramLengthOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetScanner_FPGAProgramLength');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_FPGAProgramLengthAddr;
    await this.connection.send(req);
  }
  // #17602
  async ReadScanner_FPGAProgramEdition(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.Scanner_FPGAProgramEditionOccupancy,
      'ReadScanner_FPGAProgramEdition',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_FPGAProgramEditionAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #17622
  async SetScanner_FPGAProgramEdition(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    scanner_FPGAProgramEdition: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      scanner_FPGAProgramEdition,
      AddressMapping.Scanner_FPGAProgramEditionOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetScanner_FPGAProgramEdition');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_FPGAProgramEditionAddr;
    await this.connection.send(req);
  }
  // #17632
  async ReadScanner_FPGAProgramRemarks(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Scanner_FPGAProgramRemarksOccupancy,
      'ReadScanner_FPGAProgramRemarks',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_FPGAProgramRemarksAddr;
    return (await this.connection.send(req)).data;
  }
  // #17654
  async SetScanner_FPGAProgramRemarks(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    scanner_FPGAProgramRemarks: number[] | Buffer,
  ): Promise<void> {
    if (scanner_FPGAProgramRemarks.length !== AddressMapping.Scanner_FPGAProgramRemarksOccupancy)
      throw new TypeError(`Invalid buffer size: ${scanner_FPGAProgramRemarks.length}`);
    const req = new Request(
      scanner_FPGAProgramRemarks,
      bBroadcast,
      'SetScanner_FPGAProgramRemarks',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_FPGAProgramRemarksAddr;
    await this.connection.send(req);
  }
  // #17692
  async ReadScanner_FPGAProgramInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Scanner_FPGAProgramInfoOccupancy,
      'ReadScanner_FPGAProgramInfo',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_FPGAProgramInfoAddr;
    return (await this.connection.send(req)).data;
  }
  // #17714
  async SetScanner_FPGAProgramInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    scanner_FPGAProgramRemarks: number[] | Buffer,
  ): Promise<void> {
    if (scanner_FPGAProgramRemarks.length !== AddressMapping.Scanner_FPGAProgramInfoOccupancy)
      throw new TypeError(`Invalid buffer size: ${scanner_FPGAProgramRemarks.length}`);
    const req = new Request(scanner_FPGAProgramRemarks, bBroadcast, 'SetScanner_FPGAProgramInfo');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_FPGAProgramInfoAddr;
    await this.connection.send(req);
  }
  // #17723
  async ReadSender3D_FPGAProgramInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Sender3D_FPGAProgramInfoOccupancy,
      'ReadSender3D_FPGAProgramInfo',
    );
    req.destination = addr;
    req.deviceType = 4;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Sender3D_FPGAProgramInfoAddr;
    return (await this.connection.send(req)).data;
  }
  // #17745
  async ReadSender3D_McuProgramInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Sender3D_McuProgramInfoOccupancy,
      'ReadSender3D_McuProgramInfo',
    );
    req.destination = addr;
    req.deviceType = 4;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Sender3D_McuProgramInfoAddr;
    return (await this.connection.send(req)).data;
  }
  // #17767
  async SetSender_ScannerFPGAFileData(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    curPackIndex: number,
    max_OnePackLen: number,
    fileBytes: number[] | Buffer,
  ): Promise<void> {
    let array: Buffer | null;
    let num: number = Math.imul(curPackIndex, max_OnePackLen) | 0;
    if (num >= fileBytes.length) {
      throw new RangeError('Invalid request arguments');
    }
    let num2: number = (AddressMapping.Scanner_FPGAProgramLengthAddr + num) >>> 0;
    let num3: number = (num2 >>> 16) & 65535;
    let num4: number = num2 & 65535;
    if (((num + max_OnePackLen) | 0) <= fileBytes.length) {
      array = Buffer.alloc(max_OnePackLen);
      setterPayload.copy(fileBytes, num, array, 0, max_OnePackLen);
    } else {
      array = Buffer.alloc((fileBytes.length - num) | 0);
      setterPayload.copy(fileBytes, num, array, 0, array.length);
    }
    const req = new Request(array, bBroadcast, 'SetSender_ScannerFPGAFileData');
    req.destination = addr;
    req.deviceType = 1 & 255;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num3 * 65536 + num4;
    await this.connection.send(req);
  }
  // #17793
  async ReadScanner_McuProgram(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    readLength: number,
  ): Promise<Buffer> {
    const req = new Request(readLength, 'ReadScanner_McuProgram');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_McuProgramLengthAddr;
    return (await this.connection.send(req)).data;
  }
  // #17802
  async ReadScanner_McuProgramLength(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.Scanner_McuProgramLengthOccupancy,
      'ReadScanner_McuProgramLength',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_McuProgramLengthAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #17822
  async SetScanner_McuProgramLength(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    scanner_McuProgramLength: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      scanner_McuProgramLength,
      AddressMapping.Scanner_McuProgramLengthOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetScanner_McuProgramLength');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_McuProgramLengthAddr;
    await this.connection.send(req);
  }
  // #17832
  async ReadScanner_McuProgramEdition(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.Scanner_McuProgramEditionOccupancy,
      'ReadScanner_McuProgramEdition',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_McuProgramEditionAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #17852
  async SetScanner_McuProgramEdition(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    scanner_McuProgramEdition: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      scanner_McuProgramEdition,
      AddressMapping.Scanner_McuProgramEditionOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetScanner_McuProgramEdition');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_McuProgramEditionAddr;
    await this.connection.send(req);
  }
  // #17862
  async ReadScanner_McuProgramRemarks(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Scanner_McuProgramRemarksOccupancy,
      'ReadScanner_McuProgramRemarks',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_McuProgramRemarksAddr;
    return (await this.connection.send(req)).data;
  }
  // #17884
  async SetScanner_McuProgramRemarks(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    scanner_McuProgramRemarks: number[] | Buffer,
  ): Promise<void> {
    if (scanner_McuProgramRemarks.length !== AddressMapping.Scanner_McuProgramRemarksOccupancy)
      throw new TypeError(`Invalid buffer size: ${scanner_McuProgramRemarks.length}`);
    const req = new Request(scanner_McuProgramRemarks, bBroadcast, 'SetScanner_McuProgramRemarks');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_McuProgramRemarksAddr;
    await this.connection.send(req);
  }
  // #17922
  async SetSender_ScannerMcuFileData(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    curPackIndex: number,
    max_OnePackLen: number,
    fileBytes: number[] | Buffer,
  ): Promise<void> {
    let array: Buffer | null;
    let num: number = Math.imul(curPackIndex, max_OnePackLen) | 0;
    if (num >= fileBytes.length) {
      throw new RangeError('Invalid request arguments');
    }
    let num2: number = (AddressMapping.Scanner_McuProgramLengthAddr + num) >>> 0;
    let num3: number = (num2 >>> 16) & 65535;
    let num4: number = num2 & 65535;
    if (((num + max_OnePackLen) | 0) <= fileBytes.length) {
      array = Buffer.alloc(max_OnePackLen);
      setterPayload.copy(fileBytes, num, array, 0, max_OnePackLen);
    } else {
      array = Buffer.alloc((fileBytes.length - num) | 0);
      setterPayload.copy(fileBytes, num, array, 0, array.length);
    }
    const req = new Request(array, bBroadcast, 'SetSender_ScannerMcuFileData');
    req.destination = addr;
    req.deviceType = 1 & 255;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num3 * 65536 + num4;
    await this.connection.send(req);
  }
  // #17948
  async ReadScanner_McuProgramInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Scanner_McuProgramInfoOccupancy,
      'ReadScanner_McuProgramInfo',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_McuProgramInfoAddr;
    return (await this.connection.send(req)).data;
  }
  // #17970
  async SetScanner_McuProgramInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    scanner_McuProgramRemarks: number[] | Buffer,
  ): Promise<void> {
    if (scanner_McuProgramRemarks.length !== AddressMapping.Scanner_McuProgramInfoOccupancy)
      throw new TypeError(`Invalid buffer size: ${scanner_McuProgramRemarks.length}`);
    const req = new Request(scanner_McuProgramRemarks, bBroadcast, 'SetScanner_McuProgramInfo');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_McuProgramInfoAddr;
    await this.connection.send(req);
  }
  // #17979
  async ReadTempInfoOfScanCard(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.Scanner_TempInfoOfScanCardOccupancy,
      'ReadTempInfoOfScanCard',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_TempInfoOfScanCardhAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #18008
  async ReadHumiOfScanCard(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.Scanner_HumiOfScanCardOccupancy, 'ReadHumiOfScanCard');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_HumiOfScanCardAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #18031
  async ReadVoltageOfScanCard(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.Scanner_VoltageOfScanCardOccupancy,
      'ReadVoltageOfScanCard',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_VoltageOfScanCardAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #18054
  async ReadAttachedMonitorCardExist(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.AttachedMonitorCardExistOccupancy,
      'ReadAttachedMonitorCardExist',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.AttachedMonitorCardExistAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #18083
  async ReadAttachedMonitorCardModle(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.AttachedMonitorCardModleOccupancy,
      'ReadAttachedMonitorCardModle',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.AttachedMonitorCardModleAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #18103
  async ReadAttachedMonitorCardProgramVersion(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.AttachedMonitorCardProgramVersionOccupancy,
      'ReadAttachedMonitorCardProgramVersion',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.AttachedMonitorCardProgramVersionAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #18123
  async ReadTempInfoOfMonitorCard(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.Scanner_TempInfoOfMonitorCardOccupancy,
      'ReadTempInfoOfMonitorCard',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_TempInfoOfMonitorCardAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #18152
  async ReadHumiOfMonitorCard(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.Scanner_HumiOfMonitorCardOccupancy,
      'ReadHumiOfMonitorCard',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_HumiOfMonitorCardAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #18175
  async ReadSmokeWarningOfMonitorCard(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.Scanner_SmokeWarningOfMonitorCardOccupancy,
      'ReadSmokeWarningOfMonitorCard',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_SmokeWarningOfMonitorCardAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #18207
  async ReadFanSpeedOfMonitorCard(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    readCountOfFan: number,
    beginIdnexOfFan: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Scanner_FanSpeedOfMonitorCardOccupancy * readCountOfFan,
      'ReadFanSpeedOfMonitorCard',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address =
      AddressMapping.Scanner_FanSpeedOfMonitorCardAddr +
      AddressMapping.Scanner_FanSpeedOfMonitorCardOccupancy * beginIdnexOfFan;
    return (await this.connection.send(req)).data;
  }
  // #18235
  async ReadVoltageOfMonitorCard(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    readCountOfValtage: number,
    beginIdnexOfValtage: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Scanner_VoltageOfMonitorCardOccupancy * readCountOfValtage,
      'ReadVoltageOfMonitorCard',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address =
      AddressMapping.Scanner_VoltageOfMonitorCardAddr +
      AddressMapping.Scanner_VoltageOfMonitorCardOccupancy * beginIdnexOfValtage;
    return (await this.connection.send(req)).data;
  }
  // #18263
  async ReadAllStatus(addr: number, portAddr: number, scanBoardAddr: number): Promise<Buffer> {
    const req = new Request(AddressMapping.Scanner_AllMonitorDataOccupancy, 'ReadAllStatus');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_AllMonitorDataAddr;
    return (await this.connection.send(req)).data;
  }
  // #18272
  async ReadAllStatus_1(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    readLength: number,
  ): Promise<Buffer> {
    const req = new Request(readLength, 'ReadAllStatus_1');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_AllMonitorDataAddr;
    return (await this.connection.send(req)).data;
  }
  // #18281
  async ReadAllModuelStatus(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    readLength: number,
  ): Promise<Buffer> {
    const req = new Request(readLength, 'ReadAllModuelStatus');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_AllMonitorModuelDataAddr;
    return (await this.connection.send(req)).data;
  }
  // #18290
  async ReadAllModuelTBS614Status(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    readLength: number,
  ): Promise<Buffer> {
    const req = new Request(readLength, 'ReadAllModuelTBS614Status');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_AllMonitorModuelTBS614DataAddr;
    return (await this.connection.send(req)).data;
  }
  // #18429
  async ReadHubMonitorStatus(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(AddressMapping.Scanner_HubMonitorDataOccupancy, 'ReadHubMonitorStatus');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_HubMonitorAllDataAddr;
    return (await this.connection.send(req)).data;
  }
  // #18438
  async ReadHubMonitorStatus_1(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    readLength: number,
  ): Promise<Buffer> {
    const req = new Request(readLength, 'ReadHubMonitorStatus_1');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_HubMonitorAllDataAddr;
    return (await this.connection.send(req)).data;
  }
  // #18560
  async ReadAutoCorrectUpload(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.AutoCorrectUploadOccupancy, 'ReadAutoCorrectUpload');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.AutoCorrectUploadAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #18587
  async SetAutoCorrectUpload(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    AutoCorrect: boolean,
  ): Promise<void> {
    const req = new Request(AutoCorrect ? [85] : [5], bBroadcast, 'SetAutoCorrectUpload');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.AutoCorrectUploadAddr;
    await this.connection.send(req);
  }
  // #18605
  async SetAutoHotCorrectUpload(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    autoHotCorrect: boolean,
  ): Promise<void> {
    const req = new Request(autoHotCorrect ? [128] : [0], bBroadcast, 'SetAutoHotCorrectUpload');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMappingScanner.AutoHotCorrectUploadAddr;
    await this.connection.send(req);
  }
  // #18623
  async ReadScanCardAllStatus(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.Scanner_ScanCardAllStatusOccupancy,
      'ReadScanCardAllStatus',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_ScanCardAllStatusAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #18666
  async ReadScanner_MutiChipRamA(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    readLength: number,
  ): Promise<Buffer> {
    const req = new Request(readLength, 'ReadScanner_MutiChipRamA');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_MutiChipRamAAddr;
    return (await this.connection.send(req)).data;
  }
  // #18688
  async SetScanner_MutiChipRamA(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    mutiChipRamA: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(mutiChipRamA, bBroadcast, 'SetScanner_MutiChipRamA');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_MutiChipRamAAddr;
    await this.connection.send(req);
  }
  // #18728
  async ReadScanner_MutiChipRamB(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    readLength: number,
  ): Promise<Buffer> {
    const req = new Request(readLength, 'ReadScanner_MutiChipRamB');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_MutiChipRamBAddr;
    return (await this.connection.send(req)).data;
  }
  // #18750
  async SetScanner_MutiChipRamB(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    mutiChipRamB: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(mutiChipRamB, bBroadcast, 'SetScanner_MutiChipRamB');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_MutiChipRamBAddr;
    await this.connection.send(req);
  }
  // #18790
  async ReadScanner_MutiChipRamC(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    readLength: number,
  ): Promise<Buffer> {
    const req = new Request(readLength, 'ReadScanner_MutiChipRamC');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_MutiChipRamCAddr;
    return (await this.connection.send(req)).data;
  }
  // #18812
  async SetScanner_MutiChipRamC(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    mutiChipRamC: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(mutiChipRamC, bBroadcast, 'SetScanner_MutiChipRamC');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_MutiChipRamCAddr;
    await this.connection.send(req);
  }
  // #18823
  async SetScanner_MutiChipRamD(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    mutiChipRamD: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(mutiChipRamD, bBroadcast, 'SetScanner_MutiChipRamD');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_MutiChipRamDAddr;
    await this.connection.send(req);
  }
  // #18863
  async SetScanner_MutiChipICRamA(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    mutiChipRamA: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(mutiChipRamA, bBroadcast, 'SetScanner_MutiChipICRamA');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_MutiChipICRamAAddr;
    await this.connection.send(req);
  }
  // #18874
  async SetScanner_MutiChipICRamD(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    mutiChipRamD: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(mutiChipRamD, bBroadcast, 'SetScanner_MutiChipICRamD');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_MutiChipICRamDAddr;
    await this.connection.send(req);
  }
  // #18885
  async SetScanner_MutiChipRamA_100(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    mutiChipRamA_100: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(mutiChipRamA_100, bBroadcast, 'SetScanner_MutiChipRamA_100');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_MutiChipRamA_100Addr;
    await this.connection.send(req);
  }
  // #18896
  async SetScanner_MutiChipRamD_100(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    mutiChipRamD_100: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(mutiChipRamD_100, bBroadcast, 'SetScanner_MutiChipRamD_100');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_MutiChipRamD_100Addr;
    await this.connection.send(req);
  }
  // #18907
  async Set2038SBlankOptimizationLevel1(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    blankLevelValue: number,
  ): Promise<void> {
    const req = new Request([blankLevelValue], bBroadcast, 'Set2038SBlankOptimizationLevel1');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_2038SBlankOptimizationLevelAddr1;
    await this.connection.send(req);
  }
  // #18918
  async Read2038SBlankOptimizationLevel1(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.LowAshCompensationOne5253Occupancy,
      'Read2038SBlankOptimizationLevel1',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_2038SBlankOptimizationLevelAddr1;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #18938
  async Set2038SBlankOptimizationLevel2(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    blankLevelValue: number,
  ): Promise<void> {
    const req = new Request([blankLevelValue], bBroadcast, 'Set2038SBlankOptimizationLevel2');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_2038SBlankOptimizationLevelAddr2;
    await this.connection.send(req);
  }
  // #18949
  async Read2038SBlankOptimizationLevel2(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.Scanner_BlankOptimizationLevelOccupancy,
      'Read2038SBlankOptimizationLevel2',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_2038SBlankOptimizationLevelAddr2;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #18969
  async Set2038SPhotoBlankOptimizationLevel1(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    blankLevelValue: number,
  ): Promise<void> {
    const req = new Request([blankLevelValue], bBroadcast, 'Set2038SPhotoBlankOptimizationLevel1');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_2038SPhotoBlankOptimizationLevelAddr1;
    await this.connection.send(req);
  }
  // #18980
  async Set2038SPhotoBlankOptimizationLevel2(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    blankLevelValue: number,
  ): Promise<void> {
    const req = new Request([blankLevelValue], bBroadcast, 'Set2038SPhotoBlankOptimizationLevel2');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_2038SPhotoBlankOptimizationLevelAddr2;
    await this.connection.send(req);
  }
  // #18991
  async Set9868ABlankOptimizationLevel1(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    blankLevelValue: number,
  ): Promise<void> {
    const req = new Request([blankLevelValue], bBroadcast, 'Set9868ABlankOptimizationLevel1');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_9868ABlankOptimizationLevelAddr1;
    await this.connection.send(req);
  }
  // #19002
  async Read9868ABlankOptimizationLevel1(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.Scanner_BlankOptimizationLevelOccupancy,
      'Read9868ABlankOptimizationLevel1',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_9868ABlankOptimizationLevelAddr1;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #19022
  async Set9868ABlankOptimizationLevel2(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    blankLevelValue: number,
  ): Promise<void> {
    const req = new Request([blankLevelValue], bBroadcast, 'Set9868ABlankOptimizationLevel2');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_9868ABlankOptimizationLevelAddr2;
    await this.connection.send(req);
  }
  // #19033
  async Read9868ABlankOptimizationLevel2(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.Scanner_BlankOptimizationLevelOccupancy,
      'Read9868ABlankOptimizationLevel2',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_9868ABlankOptimizationLevelAddr2;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #19053
  async Set9868APhotoBlankOptimizationLevel1(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    blankLevelValue: number,
  ): Promise<void> {
    const req = new Request([blankLevelValue], bBroadcast, 'Set9868APhotoBlankOptimizationLevel1');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_9868APhotoBlankOptimizationLevelAddr1;
    await this.connection.send(req);
  }
  // #19064
  async Set9868APhotoBlankOptimizationLevel2(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    blankLevelValue: number,
  ): Promise<void> {
    const req = new Request([blankLevelValue], bBroadcast, 'Set9868APhotoBlankOptimizationLevel2');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_9868APhotoBlankOptimizationLevelAddr2;
    await this.connection.send(req);
  }
  // #19075
  async ReadScanner_NewOETable(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(AddressMapping.NewOETableOccupancy, 'ReadScanner_NewOETable');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.NewOETableAddr;
    return (await this.connection.send(req)).data;
  }
  // #19095
  async SetScanner_NewOETable(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    newOETable: number[] | Buffer,
  ): Promise<void> {
    if (newOETable.length !== AddressMapping.NewOETableOccupancy)
      throw new TypeError(`Invalid buffer size: ${newOETable.length}`);
    const req = new Request(newOETable, bBroadcast, 'SetScanner_NewOETable');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.NewOETableAddr;
    await this.connection.send(req);
  }
  // #19109
  async ReadScanner_NewOEHighTable(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(AddressMapping.NewOEHighTableOccupancy, 'ReadScanner_NewOEHighTable');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.NewOEHighTableAddr;
    return (await this.connection.send(req)).data;
  }
  // #19129
  async SetScanner_NewOEHighTable(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    newOETable: number[] | Buffer,
  ): Promise<void> {
    if (newOETable.length !== AddressMapping.NewOEHighTableOccupancy)
      throw new TypeError(`Invalid buffer size: ${newOETable.length}`);
    const req = new Request(newOETable, bBroadcast, 'SetScanner_NewOEHighTable');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.NewOEHighTableAddr;
    await this.connection.send(req);
  }
  // #19138
  async ReadScanner_ColorRestore(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(AddressMapping.ColorRestoreOccupancy, 'ReadScanner_ColorRestore');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ColorRestoreAddr;
    return (await this.connection.send(req)).data;
  }
  // #19158
  async SetScanner_ColorRestore(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    colorRestore: number[] | Buffer,
  ): Promise<void> {
    if (colorRestore.length !== AddressMapping.ColorRestoreOccupancy)
      throw new TypeError(`Invalid buffer size: ${colorRestore.length}`);
    const req = new Request(colorRestore, bBroadcast, 'SetScanner_ColorRestore');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ColorRestoreAddr;
    await this.connection.send(req);
  }
  // #19167
  async SetScanner_DMFirst(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    DMFirst: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(DMFirst, bBroadcast, 'SetScanner_DMFirst');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_DmFirstAddr;
    await this.connection.send(req);
  }
  // #19177
  async SetScanner_DMPM(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    DMPM: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(DMPM, bBroadcast, 'SetScanner_DMPM');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_DmPMAAddr;
    await this.connection.send(req);
  }
  // #19187
  async SetScanner_DMSecond(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    DMSecond: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(DMSecond, bBroadcast, 'SetScanner_DMSecond');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_DmSecondAddr;
    await this.connection.send(req);
  }
  // #19197
  async SetScanner_DMThird(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    DMThird: number[] | Buffer,
  ): Promise<void> {
    if (DMThird.length !== 0) throw new TypeError(`Invalid buffer size: ${DMThird.length}`);
    const req = new Request(DMThird, bBroadcast, 'SetScanner_DMThird');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_DmThirdAAddr;
    await this.connection.send(req);
  }
  // #19219
  async SetScanner_OE(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    DMThird: number[] | Buffer,
  ): Promise<void> {
    if (DMThird.length !== 0) throw new TypeError(`Invalid buffer size: ${DMThird.length}`);
    const req = new Request(DMThird, bBroadcast, 'SetScanner_OE');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_OEAAddr;
    await this.connection.send(req);
  }
  // #19241
  async SetScanner_DMWSP(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    DMWSP: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(DMWSP, bBroadcast, 'SetScanner_DMWSP');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_DmWSPAAddr;
    await this.connection.send(req);
  }
  // #19316
  async ReadScanner_DMFirst(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    readLength: number,
  ): Promise<Buffer> {
    const req = new Request(readLength, 'ReadScanner_DMFirst');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_DmFirstAddr;
    return (await this.connection.send(req)).data;
  }
  // #19324
  async ReadScanner_DMPM(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    readLength: number,
  ): Promise<Buffer> {
    const req = new Request(readLength, 'ReadScanner_DMPM');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_DmPMAAddr;
    return (await this.connection.send(req)).data;
  }
  // #19332
  async ReadScanner_DMSecond(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    readLength: number,
  ): Promise<Buffer> {
    const req = new Request(readLength, 'ReadScanner_DMSecond');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_DmSecondAddr;
    return (await this.connection.send(req)).data;
  }
  // #19340
  async ReadScanner_DMThird(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    readLength: number,
  ): Promise<Buffer> {
    const req = new Request(readLength, 'ReadScanner_DMThird');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_DmThirdAAddr;
    return (await this.connection.send(req)).data;
  }
  // #19348
  async ReadScanner_DMWSP(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    readLength: number,
  ): Promise<Buffer> {
    const req = new Request(readLength, 'ReadScanner_DMWSP');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner_DmWSPAAddr;
    return (await this.connection.send(req)).data;
  }
  // #19356
  async ReadScanner_LowGrayCodeTable(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.LowGrayCodeTableOccupancy,
      'ReadScanner_LowGrayCodeTable',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.LowGrayCodeTableAddr;
    return (await this.connection.send(req)).data;
  }
  // #19376
  async SetScanner_LowGrayCodeTable(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    lowGrayCodeTable: number[] | Buffer,
  ): Promise<void> {
    if (lowGrayCodeTable.length !== AddressMapping.LowGrayCodeTableOccupancy)
      throw new TypeError(`Invalid buffer size: ${lowGrayCodeTable.length}`);
    const req = new Request(lowGrayCodeTable, bBroadcast, 'SetScanner_LowGrayCodeTable');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.LowGrayCodeTableAddr;
    await this.connection.send(req);
  }
  // #19385
  async SetScanner_AutoRefreshRate(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    autoRefreshRateData: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(autoRefreshRateData, bBroadcast, 'SetScanner_AutoRefreshRate');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.AutoRefreshRateAddr;
    await this.connection.send(req);
  }
  // #19394
  async ReadSingleChipMicyocoSpaceAuto(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.SingleChipMicyocoSpaceAutoOccupancy,
      'ReadSingleChipMicyocoSpaceAuto',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SingleChipMicyocoSpaceAutoAddr;
    return (await this.connection.send(req)).data;
  }
  // #19418
  async ReadSingleChipMicyocoSpace(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.SingleChipMicyocoSpaceOccupancy,
      'ReadSingleChipMicyocoSpace',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SingleChipMicyocoSpaceAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #19438
  async SetSingleChipMicyocoSpace(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    singleChipMicyocoSpace: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      singleChipMicyocoSpace,
      AddressMapping.ConnectRelayTemperatureOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetSingleChipMicyocoSpace');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SingleChipMicyocoSpaceAddr;
    await this.connection.send(req);
  }
  // #19448
  async ReadConnectRelayTemperature(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.ConnectRelayTemperatureOccupancy,
      'ReadConnectRelayTemperature',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ConnectRelayTemperatureAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #19470
  async SetConnectRelayTemperature(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    connectRelayTemperature: number,
  ): Promise<void> {
    let data: number = Math.fround(Math.fround(connectRelayTemperature) * 2) | 0;
    let bytes = setterPayload.patchInteger(AddressMapping.ConnectRelayTemperatureOccupancy, data);
    let num: number = (AddressMapping.ConnectRelayTemperatureAddr >>> 16) & 65535;
    let num2: number = AddressMapping.ConnectRelayTemperatureAddr & 65535;
    if (bytes.length !== AddressMapping.ConnectRelayTemperatureOccupancy)
      throw new RangeError('Invalid payload length');
    const req = new Request(bytes, bBroadcast, 'SetConnectRelayTemperature');
    req.destination = addr;
    req.deviceType = 1 & 255;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #19481
  async ReadDisConnectRelayTemperature(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.DisConnectRelayTemperatureOccupancy,
      'ReadDisConnectRelayTemperature',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DisConnectRelayTemperatureAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #19503
  async SetDisConnectRelayTemperature(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    disConnectRelayTemperature: number,
  ): Promise<void> {
    let data: number = Math.fround(Math.fround(disConnectRelayTemperature) * 2) | 0;
    let bytes = setterPayload.patchInteger(
      AddressMapping.DisConnectRelayTemperatureOccupancy,
      data,
    );
    let num: number = (AddressMapping.DisConnectRelayTemperatureAddr >>> 16) & 65535;
    let num2: number = AddressMapping.DisConnectRelayTemperatureAddr & 65535;
    if (bytes.length !== AddressMapping.DisConnectRelayTemperatureOccupancy)
      throw new RangeError('Invalid payload length');
    const req = new Request(bytes, bBroadcast, 'SetDisConnectRelayTemperature');
    req.destination = addr;
    req.deviceType = 1 & 255;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #19514
  async ReadFanSpeedGearCircuitInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.FanSpeedGearOccupancy, 'ReadFanSpeedGearCircuitInfo');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.FanSpeedGearAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #19535
  async ReadScannerRecordTime(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.ScannerRecordTimeOccupancy, 'ReadScannerRecordTime');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerRecordTimeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #19555
  async SetScannerRecordTime(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
  ): Promise<void> {
    const $data = encodeUIntLE(0, AddressMapping.ScannerRecordTimeOccupancy);
    const req = new Request($data, bBroadcast, 'SetScannerRecordTime');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerRecordTimeAddr;
    await this.connection.send(req);
  }
  // #19565
  async ReadPowerWorkState(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    powerBackNumber: number,
  ): Promise<Buffer> {
    const req = new Request(powerBackNumber, 'ReadPowerWorkState');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.PowerWorkStateAddr;
    return (await this.connection.send(req)).data;
  }
  // #19585
  async ReadScannerDigitalTubeSwitch(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.ScannerDigitalTubeSwitchOccupancy,
      'ReadScannerDigitalTubeSwitch',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerDigitalTubeSwitchAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #19608
  async SetScannerDigitalTubeSwitch(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    isOpen: boolean,
  ): Promise<void> {
    const req = new Request(isOpen ? [22] : [0], bBroadcast, 'SetScannerDigitalTubeSwitch');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerDigitalTubeSwitchAddr;
    await this.connection.send(req);
  }
  // #19622
  async ReadConfigFileID(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.ScannerConfigFileIDOccupancy, 'ReadConfigFileID');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerConfigFileIDAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #19642
  async SetConfigFileID(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    configFileID: number,
  ): Promise<void> {
    const $data = encodeUIntLE(configFileID, AddressMapping.ScannerConfigFileIDOccupancy);
    const req = new Request($data, bBroadcast, 'SetConfigFileID');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerConfigFileIDAddr;
    await this.connection.send(req);
  }
  // #19652
  async ReadScannerIrCabientCfg(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.ScannerIrCanbinetCfgOccupancy,
      'ReadScannerIrCabientCfg',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerIrCanbinetCfgAddr;
    return (await this.connection.send(req)).data;
  }
  // #19673
  async SetScannerIrCabientCfg(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBroadcast, 'SetScannerIrCabientCfg');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerIrCanbinetCfgAddr;
    await this.connection.send(req);
  }
  // #19682
  async ReadScannerCabinetID(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(AddressMapping.ScannerCabinetIDOccupancy, 'ReadScannerCabinetID');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerCabinetIDAddr;
    return (await this.connection.send(req)).data;
  }
  // #19726
  async SetScannerCabinetID(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    scannerIDInfo: {
      IsValid: boolean;
      ScannerGUID: string;
      UserModeID: string;
    },
  ): Promise<void> {
    let num: number = (AddressMapping.ScannerCabinetIDAddr >>> 16) & 65535;
    let num2: number = AddressMapping.ScannerCabinetIDAddr & 65535;
    let array: Buffer | null = Buffer.alloc(AddressMapping.ScannerCabinetIDOccupancy);
    if (scannerIDInfo.IsValid) {
      array.writeUInt8(5 & 255, 0);
    } else {
      array.writeUInt8(0 & 255, 0);
    }
    let array2: Buffer | null = setterPayload.guidBytes(scannerIDInfo.ScannerGUID);
    let num3: number = (array2.length + 1) | 0;
    let bytes: Buffer | null = Buffer.from(scannerIDInfo.UserModeID.toWellFormed(), 'utf16le');
    let length: number = Math.min(
      bytes.length,
      (AddressMapping.ScannerCabinetIDOccupancy - num3) | 0,
    );
    setterPayload.copy(array2, 0, array, 1, array2.length);
    setterPayload.copy(bytes, 0, array, num3, length);
    const req = new Request(array, bBroadcast, 'SetScannerCabinetID');
    req.destination = addr;
    req.deviceType = 1 & 255;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #19750
  async ReadScannerCabinetCorrectLocationSize(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.ScannerCabinetCorrectLocationSizeOccupancy,
      'ReadScannerCabinetCorrectLocationSize',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerCabinetCorrectLocationSizeAddr;
    return (await this.connection.send(req)).data;
  }
  // #19784
  async SetScannerCabinetCorrectLocationSize(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    scannerCabinetCorrectLocationSize: {
      Height: number;
      IsValid: boolean;
      StartCol: number;
      StartRow: number;
      Width: number;
    },
  ): Promise<void> {
    let num: number = (AddressMapping.ScannerCabinetCorrectLocationSizeAddr >>> 16) & 65535;
    let num2: number = AddressMapping.ScannerCabinetCorrectLocationSizeAddr & 65535;
    let array: Buffer | null = Buffer.alloc(
      AddressMapping.ScannerCabinetCorrectLocationSizeOccupancy,
    );
    if (scannerCabinetCorrectLocationSize.IsValid) {
      array.writeUInt8(5 & 255, 0);
    } else {
      array.writeUInt8(0 & 255, 0);
    }
    Buffer.alloc(4);
    let bytes: Buffer | null;
    bytes = setterPayload.patchInteger(4, scannerCabinetCorrectLocationSize.StartCol);
    setterPayload.copy(bytes, 0, array, 1, bytes.length);
    bytes = setterPayload.patchInteger(4, scannerCabinetCorrectLocationSize.StartRow);
    setterPayload.copy(bytes, 0, array, (bytes.length + 1) | 0, bytes.length);
    bytes = setterPayload.patchInteger(4, scannerCabinetCorrectLocationSize.Width);
    setterPayload.copy(bytes, 0, array, ((Math.imul(bytes.length, 2) | 0) + 1) | 0, bytes.length);
    bytes = setterPayload.patchInteger(4, scannerCabinetCorrectLocationSize.Height);
    setterPayload.copy(bytes, 0, array, ((Math.imul(bytes.length, 3) | 0) + 1) | 0, bytes.length);
    const req = new Request(array, bBroadcast, 'SetScannerCabinetCorrectLocationSize');
    req.destination = addr;
    req.deviceType = 1 & 255;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #19811
  async ReadSpecialFrameRate(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.SpecialFrameRateOccupancy, 'ReadSpecialFrameRate');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SpecialFrameRateAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #19832
  async SetSpecialFrameRate(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    FrameValue: number[] | Buffer,
  ): Promise<void> {
    let num: number = (AddressMapping.SpecialFrameRateAddr >>> 16) & 65535;
    let num2: number = AddressMapping.SpecialFrameRateAddr & 65535;
    let array: Buffer | null = Buffer.alloc(AddressMapping.SpecialFrameRateOccupancy);
    setterPayload.copy(FrameValue, 0, array, 0, array.length);
    const req = new Request(array, bBroadcast, 'SetSpecialFrameRate');
    req.destination = addr;
    req.deviceType = 1 & 255;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #19843
  async ReadMoudleNumber(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.ScannerMoudleNumberOccupancy, 'ReadMoudleNumber');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScanneMoudleNumberAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #19864
  async SetMoudleNumber(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    MoudleNumber: number,
  ): Promise<void> {
    const $data = encodeUIntLE(MoudleNumber, AddressMapping.ScannerMoudleNumberOccupancy);
    const req = new Request($data, bBroadcast, 'SetMoudleNumber');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScanneMoudleNumberAddr;
    await this.connection.send(req);
  }
  // #19874
  async ReadDoubleCardSpace(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.DoubleModelCardSpaceCardSpaceOccupancy,
      'ReadDoubleCardSpace',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DoubleModelCardSpaceCardSpace;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #19894
  async SetScannerRecordCmd(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    bStartRecord: boolean,
  ): Promise<void> {
    const req = new Request(bStartRecord ? [1] : [0], bBroadcast, 'SetScannerRecordCmd');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DoubleModelCardSpaceRecordCmd;
    await this.connection.send(req);
  }
  // #19912
  async ReadDoubleCardRecordCmd(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.DoubleModelCardSpaceRecordCmdOccupancy,
      'ReadDoubleCardRecordCmd',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DoubleModelCardSpaceRecordCmd;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #19932
  async ReadDoubleCardEaraseState(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.DoubleModelCardSpaceEaraseStateOccupancy,
      'ReadDoubleCardEaraseState',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DoubleModelCardSpaceEaraseState;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #19961
  async SetDoubleCardEaraseState(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    EaraseTag: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      EaraseTag,
      AddressMapping.DoubleModelCardSpaceNandFlashEaraseOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetDoubleCardEaraseState');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DoubleModelCardSpaceNandFlashEarase;
    await this.connection.send(req);
  }
  // #19971
  async ReadDoubleEaraseStateCmd(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.DoubleModelCardSpaceNandFlashEaraseOccupancy,
      'ReadDoubleEaraseStateCmd',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DoubleModelCardSpaceNandFlashEarase;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #19991
  async ReadDoubleModelFrameRate(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.DoubleModelCardSpaceRecordFreOccupancy,
      'ReadDoubleModelFrameRate',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DoubleModelCardSpaceRecordFre;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #20011
  async SetScannerFrameRate(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    frameRate: number,
  ): Promise<void> {
    const $data = encodeUIntLE(frameRate, AddressMapping.DoubleModelCardSpaceRecordFreOccupancy);
    const req = new Request($data, bBroadcast, 'SetScannerFrameRate');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DoubleModelCardSpaceRecordFre;
    await this.connection.send(req);
  }
  // #20021
  async ReadModuleConfigInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    readLength: number,
  ): Promise<Buffer> {
    const req = new Request(readLength, 'ReadModuleConfigInfo');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ModuleConfigInfoAddr;
    return (await this.connection.send(req)).data;
  }
  // #20043
  async SetModuleConfigInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBroadcast, 'SetModuleConfigInfo');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ModuleConfigInfoAddr;
    await this.connection.send(req);
  }
  // #20052
  async ExtendModuleOperCmd(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
    length: number,
  ): Promise<void> {
    if (data.length !== length) throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'ExtendModuleOperCmd');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ModuleOperCmdAddr;
    await this.connection.send(req);
  }
  // #20061
  async ReadExtendModuleConfigInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    readLength: number,
  ): Promise<Buffer> {
    const req = new Request(readLength, 'ReadExtendModuleConfigInfo');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ModuleConfigInfoAddr;
    return (await this.connection.send(req)).data;
  }
  // #20083
  async ReadScannerBacklightSwitch(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.ScannerBacklightSwitchOccupancy,
      'ReadScannerBacklightSwitch',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerBacklightSwitchAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #20106
  async SetScannerBacklightSwitch(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    isOpen: boolean,
  ): Promise<void> {
    const req = new Request(isOpen ? [22] : [0], bBroadcast, 'SetScannerBacklightSwitch');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerBacklightSwitchAddr;
    await this.connection.send(req);
  }
  // #20120
  async ReadBitErrorRateData(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(AddressMapping.BitErrorRateOccupancy, 'ReadBitErrorRateData');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.BitErrorRateAddr;
    return (await this.connection.send(req)).data;
  }
  // #20155
  async WriteBitErrorRateClearData(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
  ): Promise<void> {
    const req = new Request([5], bBroadcast, 'WriteBitErrorRateClearData');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.BitErrorRateClearAddr;
    await this.connection.send(req);
  }
  // #20165
  async WriteScanerSlavaFlashToSdram(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
  ): Promise<void> {
    const req = new Request([134], bBroadcast, 'WriteScanerSlavaFlashToSdram');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerSlavaFlashToSdramAddr;
    await this.connection.send(req);
  }
  // #20175
  async WriteScanerSdramToSlaveFlash(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
  ): Promise<void> {
    const req = new Request([133], bBroadcast, 'WriteScanerSdramToSlaveFlash');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerSdramToSlaveFlash;
    await this.connection.send(req);
  }
  // #20185
  async MoveCorrectionFromSlaveFlashToSdram(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    coef: CoefTypeEnum,
  ): Promise<void> {
    const req = new Request(
      coef === CoefTypeEnum.MultiLayer ? Buffer.alloc(1) : [5],
      bBroadcast,
      'MoveCorrectionFromSlaveFlashToSdram',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address =
      coef === CoefTypeEnum.MultiLayer
        ? AddressMapping.Correction_FactoryAddr_MultiLayer
        : AddressMapping.Correction_FactoryAddr;
    await this.connection.send(req);
  }
  // #20196
  async ReadScannerState(addr: number, portAddr: number, scanBoardAddr: number): Promise<Buffer> {
    const req = new Request(AddressMapping.ScannerStateBaseOccupancy, 'ReadScannerState');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerStateBaseAddr;
    return (await this.connection.send(req)).data;
  }
  // #20205
  async MoveCorrectionFromMasterFlashToSdram(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    coef: CoefTypeEnum,
  ): Promise<void> {
    const req = new Request(Buffer.alloc(1), bBroadcast, 'MoveCorrectionFromMasterFlashToSdram');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address =
      coef === CoefTypeEnum.MultiLayer
        ? AddressMapping.Correction_ApplicationAddr_MultiLayer
        : AddressMapping.Correction_ApplicationAddr;
    await this.connection.send(req);
  }
  // #20216
  async MoveCorrectionFromSdramToSlaveFlash(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    coef: CoefTypeEnum,
  ): Promise<void> {
    const req = new Request(
      coef === CoefTypeEnum.MultiLayer ? Buffer.alloc(1) : [5],
      bBroadcast,
      'MoveCorrectionFromSdramToSlaveFlash',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address =
      coef === CoefTypeEnum.MultiLayer
        ? AddressMapping.Correction_SolidificationAddr_MultiLayer
        : AddressMapping.Correction_SolidificationAddr;
    await this.connection.send(req);
  }
  // #20227
  async MoveCorrectionFromSdramToMasterFlash(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    coef: CoefTypeEnum,
  ): Promise<void> {
    const req = new Request(Buffer.alloc(1), bBroadcast, 'MoveCorrectionFromSdramToMasterFlash');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address =
      coef === CoefTypeEnum.MultiLayer
        ? AddressMapping.Correction_RestitutionAddr_MultiLayer
        : AddressMapping.Correction_RestitutionAddr;
    await this.connection.send(req);
  }
  // #20238
  async WriteMappingFrontToScaner(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
    dataLength: number,
  ): Promise<void> {
    if (data.length !== dataLength) throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'WriteMappingFrontToScaner');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.WriteScannerMappingFrontAddr;
    await this.connection.send(req);
  }
  // #20247
  async WriteScanerMapping(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    isOpen: boolean,
  ): Promise<void> {
    let array: Buffer | null;
    array = !isOpen ? Buffer.from([1]) : Buffer.from([5]);
    let num: number = (AddressMapping.ScannerMappingAddr >>> 16) & 65535;
    let num2: number = AddressMapping.ScannerMappingAddr & 65535;
    if (array.length !== AddressMapping.ScannerMappingOccupancy)
      throw new RangeError('Invalid payload length');
    const req = new Request(array, bBroadcast, 'WriteScanerMapping');
    req.destination = addr;
    req.deviceType = 1 & 255;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #20258
  async SaveScannerFontLibToFlash(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
  ): Promise<void> {
    const req = new Request([5], bBroadcast, 'SaveScannerFontLibToFlash');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SaveScannerFontLibAddr;
    await this.connection.send(req);
  }
  // #20268
  async WriteScannerResetEn(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    isOpen: boolean,
    length: number,
  ): Promise<void> {
    const $data = encodeUIntLE(!isOpen ? 4 : 5, AddressMapping.ResetEnPointOccupancy);
    if ($data.length !== length) throw new TypeError(`Invalid buffer size: ${$data.length}`);
    const req = new Request($data, bBroadcast, 'WriteScannerResetEn');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerResetEnAddr;
    await this.connection.send(req);
  }
  // #20281
  async ReadScannerResetEn(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.ResetEnPointOccupancy, 'ReadScannerResetEn');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerResetEnAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #20301
  async WriteScannerResetCycleNum(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    cycleNum: number,
    length: number,
  ): Promise<void> {
    const $data = encodeUIntLE(cycleNum, AddressMapping.ResetCycleNumPointOccupancy);
    if ($data.length !== length) throw new TypeError(`Invalid buffer size: ${$data.length}`);
    const req = new Request($data, bBroadcast, 'WriteScannerResetCycleNum');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerResetCycleNumAddr;
    await this.connection.send(req);
  }
  // #20312
  async ReadScannerResetCycleNum(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.ResetCycleNumPointOccupancy, 'ReadScannerResetCycleNum');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerResetCycleNumAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #20332
  async WriteScannerResetCommand(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    resetType: ResetAndSwitchCommandTypeEnum,
  ): Promise<void> {
    const req = new Request([resetType], bBroadcast, 'WriteScannerResetCommand');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerResetAndSwitchAddr;
    await this.connection.send(req);
  }
  // #20342
  async Switch2053IP(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    switchIP2053Enable: boolean,
  ): Promise<void> {
    const $data = encodeUIntLE(!switchIP2053Enable ? 5 : 0, AddressMapping.SwitchIP2053Occupancy);
    const req = new Request($data, bBroadcast, 'Switch2053IP');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SwitchIP2053Addr;
    await this.connection.send(req);
  }
  // #20357
  async SwitchAutoOrManualLinearTable(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    switchAutoOrManualEnable: boolean,
  ): Promise<void> {
    const $data = encodeUIntLE(
      switchAutoOrManualEnable ? 1 : 0,
      AddressMapping.SwitchAutoOrManualLinearTableOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SwitchAutoOrManualLinearTable');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SwitchAutoOrManualLinearTableAddr;
    await this.connection.send(req);
  }
  // #20369
  async StartAutoLinearTable(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
  ): Promise<void> {
    const $data = encodeUIntLE(1, AddressMapping.StartAutoLinearTableOccupancy);
    const req = new Request($data, bBroadcast, 'StartAutoLinearTable');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.StartAutoLinearTableAddr;
    await this.connection.send(req);
  }
  // #20380
  async SetSpecialParam(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    rowChangePoint: number,
  ): Promise<void> {
    const $data = encodeUIntLE(rowChangePoint, AddressMapping.RowChangePointOccupancy);
    const req = new Request($data, bBroadcast, 'SetSpecialParam');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.StartAutoLinearTableAddr;
    await this.connection.send(req);
  }
  // #20390
  async ReadGammaMaxValue2053(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.GammaMaxValue2053Occupancy, 'ReadGammaMaxValue2053');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GammaMaxValue2053Addr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #20410
  async SetGammaMaxValue2053(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    GammaMaxValue2053: number,
  ): Promise<void> {
    let array: Buffer | null = Buffer.from([Math.fround(GammaMaxValue2053) & 255, 0]);
    let num: number = Math.fround(
      Math.fround(GammaMaxValue2053) - Math.fround(setterPayload.at(array, 0) | 0),
    );
    array.writeUInt8(
      setterPayload.roundToEven(Math.fround(Math.fround(num) * 100), 1) & 255 & 255,
      1,
    );
    let num2: number = (AddressMapping.GammaMaxValue2053Addr >>> 16) & 65535;
    let num3: number = AddressMapping.GammaMaxValue2053Addr & 65535;
    if (array.length !== AddressMapping.GammaMaxValue2053Occupancy)
      throw new RangeError('Invalid payload length');
    const req = new Request(array, bBroadcast, 'SetGammaMaxValue2053');
    req.destination = addr;
    req.deviceType = 1 & 255;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num2 * 65536 + num3;
    await this.connection.send(req);
  }
  // #20426
  async ReadGammaMaxValue(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.GammaMaxValue2053Occupancy, 'ReadGammaMaxValue');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GammaMaxValue2053Addr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #20435
  async SetGammaMaxValue(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    GammaMaxValue2053: number,
  ): Promise<void> {
    const $data = encodeUIntLE(GammaMaxValue2053, AddressMapping.GammaMaxValue2053Occupancy);
    const req = new Request($data, bBroadcast, 'SetGammaMaxValue');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GammaMaxValue2053Addr;
    await this.connection.send(req);
  }
  // #20445
  async ReadEnhancedMode2053(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.EnhancedMode2053Occupancy, 'ReadEnhancedMode2053');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.EnhancedMode2053Addr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #20483
  async SetEnhancedMode2053(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    EnhancedModeSwitch2053: boolean,
    EnhancedMode2053: number,
  ): Promise<void> {
    let array: Buffer | null = Buffer.from([0]);
    if (EnhancedModeSwitch2053) {
      array.writeUInt8((setterPayload.at(array, 0) | 128) & 255, 0);
    }
    array.writeUInt8((setterPayload.at(array, 0) + EnhancedMode2053) & 255, 0);
    let num: number = (AddressMapping.EnhancedMode2053Addr >>> 16) & 65535;
    let num2: number = AddressMapping.EnhancedMode2053Addr & 65535;
    if (array.length !== AddressMapping.EnhancedMode2053Occupancy)
      throw new RangeError('Invalid payload length');
    const req = new Request(array, bBroadcast, 'SetEnhancedMode2053');
    req.destination = addr;
    req.deviceType = 1 & 255;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #20498
  async SetScanBoardDataTo2000(
    addr: number,
    portIndex: number,
    scanIndex: number,
    data: number[] | Buffer,
    length: number,
  ): Promise<void> {
    if (data.length !== length) throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, false, 'SetScanBoardDataTo2000');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portIndex;
    req.rcvIndex = scanIndex;
    req.address = AddressMapping.SDKReadOrWriteAddr;
    await this.connection.send(req);
  }
  // #20507
  async ReadScanBoardDataTo2000(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    length: number,
  ): Promise<Buffer> {
    const req = new Request(length, 'ReadScanBoardDataTo2000');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SDKReadOrWriteAddr;
    return (await this.connection.send(req)).data;
  }
  // #20516
  async SetScanBoardDataTo2500(
    addr: number,
    portIndex: number,
    scanIndex: number,
    data: number[] | Buffer,
    length: number,
  ): Promise<void> {
    if (data.length !== length) throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, false, 'SetScanBoardDataTo2500');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portIndex;
    req.rcvIndex = scanIndex;
    req.address = AddressMapping.SDKNewReadOrWriteAddr;
    await this.connection.send(req);
  }
  // #20525
  async ReadScanBoardDataTo2500(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    length: number,
  ): Promise<Buffer> {
    const req = new Request(length, 'ReadScanBoardDataTo2500');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SDKNewReadOrWriteAddr;
    return (await this.connection.send(req)).data;
  }
  // #20534
  async ReadABCDESignalDelay(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.ABCDESignalDelayOccupancy, 'ReadABCDESignalDelay');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ABCDESignalDelayAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #20572
  async SetABCDESignalDelay(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    ABCDESignalDelay: number,
  ): Promise<void> {
    const req = new Request([ABCDESignalDelay], bBroadcast, 'SetABCDESignalDelay');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ABCDESignalDelayAddr;
    await this.connection.send(req);
  }
  // #20582
  async ReadScannerColorSupportInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.ScannerColorSupportInfoOccupancy,
      'ReadScannerColorSupportInfo',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerColorSupportInfoAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #20602
  async SetScannerRGBColor(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBroadcast, 'SetScannerRGBColor');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerRGBColorAddr;
    await this.connection.send(req);
  }
  // #20611
  async SetScanner18bitGrayScale(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
    colorType: number,
    isLow: boolean,
  ): Promise<void> {
    let num: number;
    let num2: number;
    switch (colorType) {
      case 0:
        if (isLow) {
          num = (AddressMapping.Scanner_18lowGrayScaleRedAddr >>> 16) & 65535;
          num2 = AddressMapping.Scanner_18lowGrayScaleRedAddr & 65535;
        } else {
          num = (AddressMapping.Scanner_18HighGrayScaleRedAddr >>> 16) & 65535;
          num2 = AddressMapping.Scanner_18HighGrayScaleRedAddr & 65535;
        }
        break;
      case 1:
        if (isLow) {
          num = (AddressMapping.Scanner_18lowGrayScaleGreenAddr >>> 16) & 65535;
          num2 = AddressMapping.Scanner_18lowGrayScaleGreenAddr & 65535;
        } else {
          num = (AddressMapping.Scanner_18HighGrayScaleGreenAddr >>> 16) & 65535;
          num2 = AddressMapping.Scanner_18HighGrayScaleGreenAddr & 65535;
        }
        break;
      case 2:
        if (isLow) {
          num = (AddressMapping.Scanner_18lowGrayScaleBlueAddr >>> 16) & 65535;
          num2 = AddressMapping.Scanner_18lowGrayScaleBlueAddr & 65535;
        } else {
          num = (AddressMapping.Scanner_18HighGrayScaleBlueAddr >>> 16) & 65535;
          num2 = AddressMapping.Scanner_18HighGrayScaleBlueAddr & 65535;
        }
        break;
      default:
        num = (AddressMapping.Scanner_GrayScaleRedAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_GrayScaleRedAddr & 65535;
        break;
    }
    const req = new Request(data, bBroadcast, 'SetScanner18bitGrayScale');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #20663
  async SetScanner18bitWhiteGrayScale(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
    colorType: number,
    isLow: boolean,
  ): Promise<void> {
    let num: number;
    let num2: number;
    switch (colorType) {
      case 0:
        if (isLow) {
          num = (AddressMapping.Scanner_18lowGrayScale22RedAddr >>> 16) & 65535;
          num2 = AddressMapping.Scanner_18lowGrayScale22RedAddr & 65535;
        } else {
          num = (AddressMapping.Scanner_18HighGrayScale22RedAddr >>> 16) & 65535;
          num2 = AddressMapping.Scanner_18HighGrayScale22RedAddr & 65535;
        }
        break;
      case 1:
        if (isLow) {
          num = (AddressMapping.Scanner_18lowGrayScale22GreenAddr >>> 16) & 65535;
          num2 = AddressMapping.Scanner_18lowGrayScale22GreenAddr & 65535;
        } else {
          num = (AddressMapping.Scanner_18HighGrayScale22GreenAddr >>> 16) & 65535;
          num2 = AddressMapping.Scanner_18HighGrayScale22GreenAddr & 65535;
        }
        break;
      case 2:
        if (isLow) {
          num = (AddressMapping.Scanner_18lowGrayScale22BlueAddr >>> 16) & 65535;
          num2 = AddressMapping.Scanner_18lowGrayScale22BlueAddr & 65535;
        } else {
          num = (AddressMapping.Scanner_18HighGrayScale22BlueAddr >>> 16) & 65535;
          num2 = AddressMapping.Scanner_18HighGrayScale22BlueAddr & 65535;
        }
        break;
      default:
        num = (AddressMapping.Scanner_18lowGrayScale22RedAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_18lowGrayScale22RedAddr & 65535;
        break;
    }
    const req = new Request(data, bBroadcast, 'SetScanner18bitWhiteGrayScale');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #20715
  async SetScannerGrayScale(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
    colorType: number,
  ): Promise<void> {
    let num: number;
    let num2: number;
    switch (colorType) {
      case 0:
        num = (AddressMapping.Scanner_GrayScaleRedAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_GrayScaleRedAddr & 65535;
        break;
      case 1:
        num = (AddressMapping.Scanner_GrayScaleGreenAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_GrayScaleGreenAddr & 65535;
        break;
      case 2:
        num = (AddressMapping.Scanner_GrayScaleBlueAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_GrayScaleBlueAddr & 65535;
        break;
      default:
        num = (AddressMapping.Scanner_GrayScaleRedAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_GrayScaleRedAddr & 65535;
        break;
    }
    const req = new Request(data, bBroadcast, 'SetScannerGrayScale');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #20743
  async SetScannerWhiteGrayScale(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
    colorType: number,
  ): Promise<void> {
    let num: number;
    let num2: number;
    switch (colorType) {
      case 0:
        num = (AddressMapping.Scanner_WhiteGrayScaleRedAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_WhiteGrayScaleRedAddr & 65535;
        break;
      case 1:
        num = (AddressMapping.Scanner_WhiteGrayScaleGreenAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_WhiteGrayScaleGreenAddr & 65535;
        break;
      case 2:
        num = (AddressMapping.Scanner_WhiteGrayScaleBlueAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_WhiteGrayScaleBlueAddr & 65535;
        break;
      default:
        num = (AddressMapping.Scanner_WhiteGrayScaleRedAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_WhiteGrayScaleRedAddr & 65535;
        break;
    }
    const req = new Request(data, bBroadcast, 'SetScannerWhiteGrayScale');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #20771
  async SetScanner22bitGrayScale(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
    colorType: number,
  ): Promise<void> {
    let num: number;
    let num2: number;
    switch (colorType) {
      case 0:
        num = (AddressMapping.Scanner_GrayScale22RedAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_GrayScale22RedAddr & 65535;
        break;
      case 1:
        num = (AddressMapping.Scanner_GrayScale22GreenAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_GrayScale22GreenAddr & 65535;
        break;
      case 2:
        num = (AddressMapping.Scanner_GrayScale22BlueAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_GrayScale22BlueAddr & 65535;
        break;
      default:
        num = (AddressMapping.Scanner_GrayScale22RedAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_GrayScale22RedAddr & 65535;
        break;
    }
    const req = new Request(data, bBroadcast, 'SetScanner22bitGrayScale');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #20799
  async SetScannerGrayScaleCoef(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
    colorType: number,
  ): Promise<void> {
    let num: number;
    let num2: number;
    switch (colorType) {
      case 0:
        num = (AddressMapping.Scanner_GrayScaleRedCoefAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_GrayScaleRedCoefAddr & 65535;
        break;
      case 1:
        num = (AddressMapping.Scanner_GrayScaleGreenCoefAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_GrayScaleGreenCoefAddr & 65535;
        break;
      case 2:
        num = (AddressMapping.Scanner_GrayScaleBlueCoefAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_GrayScaleBlueCoefAddr & 65535;
        break;
      default:
        num = (AddressMapping.Scanner_GrayScaleRedCoefAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_GrayScaleRedCoefAddr & 65535;
        break;
    }
    const req = new Request(data, bBroadcast, 'SetScannerGrayScaleCoef');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #20827
  async ReadScannerGrayScaleCoef(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    colorType?: number,
  ): Promise<Buffer> {
    let num: number;
    let num2: number;
    switch (colorType) {
      case 0:
        num = (AddressMapping.Scanner_GrayScaleRedCoefAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_GrayScaleRedCoefAddr & 65535;
        break;
      case 1:
        num = (AddressMapping.Scanner_GrayScaleGreenCoefAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_GrayScaleGreenCoefAddr & 65535;
        break;
      case 2:
        num = (AddressMapping.Scanner_GrayScaleBlueCoefAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_GrayScaleBlueCoefAddr & 65535;
        break;
      default:
        num = (AddressMapping.Scanner_GrayScaleRedCoefAddr >>> 16) & 65535;
        num2 = AddressMapping.Scanner_GrayScaleRedCoefAddr & 65535;
        break;
    }
    const req = new Request(
      AddressMapping.ScannerGrayScaleBlueCoefOccupancy,
      'ReadScannerGrayScaleCoef',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    return (await this.connection.send(req)).data;
  }
  // #20855
  async SetMagnitudes(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBroadcast, 'SetMagnitudes');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.MagnitudesAddr;
    await this.connection.send(req);
  }
  // #20864
  async ReadMagnitudes(addr: number, portAddr: number, scanBoardAddr: number): Promise<Buffer> {
    const req = new Request(AddressMapping.MagnitudesAddrOccupancy, 'ReadMagnitudes');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.MagnitudesAddr;
    return (await this.connection.send(req)).data;
  }
  // #20873
  async ReadScannerColorInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.ScannerColorInfoOccupancy, 'ReadScannerColorInfo');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerColorInfoAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #20893
  async SetScannerColorInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBroadcast, 'SetScannerColorInfo');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerColorInfoAddr;
    await this.connection.send(req);
  }
  // #20902
  async SetColorAdjustMatrixType(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBroadcast, 'SetColorAdjustMatrixType');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ColorAdjustMatrixTypeAddr;
    await this.connection.send(req);
  }
  // #20911
  async ReadColorAdjustMatrixType(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.ScannerColorInfoOccupancy, 'ReadColorAdjustMatrixType');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ColorAdjustMatrixTypeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #20920
  async ReadColorManageCoefData(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(AddressMapping.ColorManageInfoAddrOccupancy, 'ReadColorManageCoefData');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ColorManageInfoAddr;
    return (await this.connection.send(req)).data;
  }
  // #20940
  async SetScanner_ColorManageCoefData(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    colorRestore: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(colorRestore, bBroadcast, 'SetScanner_ColorManageCoefData');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ColorManageInfoAddr;
    await this.connection.send(req);
  }
  // #20949
  async ReadMGCoefData(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    rgbType?: number,
  ): Promise<Buffer> {
    let num: number = (AddressMapping.MagicGrayLutAddr >>> 16) & 65535;
    let num2: number = AddressMapping.MagicGrayLutAddr & 65535;
    let num3: number = 256;
    switch (rgbType) {
      case 1:
        num = (AddressMapping.MagicGrayLut1Addr >>> 16) & 65535;
        num2 = AddressMapping.MagicGrayLut1Addr & 65535;
        num3 = 6144;
        break;
      case 2:
        num = (AddressMapping.MagicGrayLut2Addr >>> 16) & 65535;
        num2 = AddressMapping.MagicGrayLut2Addr & 65535;
        num3 = 7680;
        break;
    }
    const req = new Request(num3, 'ReadMGCoefData');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    return (await this.connection.send(req)).data;
  }
  // #20993
  async SetScanner_MGCoefData(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    mgCoef: number[] | Buffer,
    rgbType: number,
  ): Promise<void> {
    let num: number = (AddressMapping.MagicGrayLutAddr >>> 16) & 65535;
    let num2: number = AddressMapping.MagicGrayLutAddr & 65535;
    switch (rgbType) {
      case 1:
        num = (AddressMapping.MagicGrayLut1Addr >>> 16) & 65535;
        num2 = AddressMapping.MagicGrayLut1Addr & 65535;
        break;
      case 2:
        num = (AddressMapping.MagicGrayLut2Addr >>> 16) & 65535;
        num2 = AddressMapping.MagicGrayLut2Addr & 65535;
        break;
    }
    const req = new Request(mgCoef, bBroadcast, 'SetScanner_MGCoefData');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #21013
  async ReadMGParmData(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.MGParmccupancy, 'ReadMGParmData');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.MGParmAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #21033
  async SetScanner_MGParmData(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBroadcast, 'SetScanner_MGParmData');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.MGParmAddr;
    await this.connection.send(req);
  }
  // #21042
  async ReadMGEnParmData(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.MGEnParmccupancy, 'ReadMGEnParmData');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.MGEnParmAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #21062
  async SetScanner_MGEnParmData(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number,
  ): Promise<void> {
    const req = new Request([data], bBroadcast, 'SetScanner_MGEnParmData');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.MGEnParmAddr;
    await this.connection.send(req);
  }
  // #21071
  async ReadScanner18BitEnable(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.Scanner18BitEnableOccupancy, 'ReadScanner18BitEnable');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner18BitEnableAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #21080
  async GetSannerFunctionList(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(AddressMapping.ScannerFunctionTableOccupancy1, 'GetSannerFunctionList');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerFunctionTableAddr;
    return (await this.connection.send(req)).data;
  }
  // #21103
  async SetScanner18BitEnable(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    enable: boolean,
  ): Promise<void> {
    const req = new Request(enable ? [5] : [0], bBroadcast, 'SetScanner18BitEnable');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner18BitEnableAddr;
    await this.connection.send(req);
  }
  // #21121
  async SetScannerxBitEnable(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    da: number,
  ): Promise<void> {
    const req = new Request([da], bBroadcast, 'SetScannerxBitEnable');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.Scanner22bitEnableAddr;
    await this.connection.send(req);
  }
  // #21131
  async SetScannerxBit1d8(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    da: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(da, bBroadcast, 'SetScannerxBit1d8');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerxbitTwinkleOptiAddr;
    await this.connection.send(req);
  }
  // #21140
  async SetScannerxBit1d9(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    da: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(da, bBroadcast, 'SetScannerxBit1d9');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerxbitOptiAddr;
    await this.connection.send(req);
  }
  // #21149
  async ReadClearViewInfo(addr: number, portAddr: number, scanBoardAddr: number): Promise<Buffer> {
    const req = new Request(AddressMapping.ScannerClearViewOccupancy, 'ReadClearViewInfo');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerClearViewAddr;
    return (await this.connection.send(req)).data;
  }
  // #21187
  async SetClearViewInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    info: {
      Enable: boolean;
      MasterValue: number;
      SlaveValue: number;
    },
  ): Promise<void> {
    let num: number = (AddressMapping.ScannerClearViewAddr >>> 16) & 65535;
    let num2: number = AddressMapping.ScannerClearViewAddr & 65535;
    let array: Buffer | null = Buffer.alloc(AddressMapping.ScannerClearViewOccupancy);
    if (info.Enable) {
      array.writeUInt8(5 & 255, 0);
    } else {
      array.writeUInt8(0 & 255, 0);
    }
    array.writeUInt8(info.MasterValue & 255 & 255, 1);
    array.writeUInt8(Math.abs(info.SlaveValue) & 255 & 255, 2);
    if (info.SlaveValue < 0) {
      array.writeUInt8((setterPayload.at(array, 2) | 128) & 255 & 255, 2);
    }
    const req = new Request(array, bBroadcast, 'SetClearViewInfo');
    req.destination = addr;
    req.deviceType = 1 & 255;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #21211
  async ReadClearViewEnableInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.ScannerClearViewEnable, 'ReadClearViewEnableInfo');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerClearViewAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #21234
  async SetClearViewEnableInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    enable: boolean,
  ): Promise<void> {
    const req = new Request(enable ? [5] : [0], bBroadcast, 'SetClearViewEnableInfo');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerClearViewAddr;
    await this.connection.send(req);
  }
  // #21252
  async Set2038SDelayTime(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    delayTime: number,
  ): Promise<void> {
    const $data = encodeUIntLE(delayTime, AddressMapping.DelayTimeOccupancy);
    const req = new Request($data, bBroadcast, 'Set2038SDelayTime');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DelayTimeAddr;
    await this.connection.send(req);
  }
  // #21262
  async Read2038SDelayTime(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.DelayTimeOccupancy, 'Read2038SDelayTime');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.DelayTimeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #21282
  async SetCustomGammaConfigInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    customGammaConfigInfo: number,
  ): Promise<void> {
    const $data = encodeUIntLE(customGammaConfigInfo, AddressMapping.GammaConfigInfoOccupancy);
    const req = new Request($data, bBroadcast, 'SetCustomGammaConfigInfo');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.CustomGammaConfigInfoAddr;
    await this.connection.send(req);
  }
  // #21292
  async ReadCustomGammaConfigInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.DelayTimeOccupancy, 'ReadCustomGammaConfigInfo');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.CustomGammaConfigInfoAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #21301
  async WriteScannerDoubleLock(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== 1) throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'WriteScannerDoubleLock');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerDoubleLockAddr;
    await this.connection.send(req);
  }
  // #21310
  async ReadScannerDoubleLock(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.DoubleLockPointOccupancy, 'ReadScannerDoubleLock');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerDoubleLockAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #21330
  async ReadScannerLowDelayEnable(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.ScannerLowDelayEnableOccupancy,
      'ReadScannerLowDelayEnable',
    );
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerLowDelayEnableAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #21357
  async SetScannerLowDelayEnable(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    lowDelayEnable: boolean,
  ): Promise<void> {
    const req = new Request(lowDelayEnable ? [85] : [0], bBroadcast, 'SetScannerLowDelayEnable');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerLowDelayEnableAddr;
    await this.connection.send(req);
  }
  // #21375
  async ReadSenderLowDelayEnable(addr: number): Promise<number> {
    const req = new Request(AddressMapping.LowDelayOccupancy, 'ReadSenderLowDelayEnable');
    req.destination = addr;
    req.address = AddressMapping.LowDelayAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #21402
  async SetSenderLowDelayEnable(
    addr: number,
    bBroadcast: boolean,
    enableLowDelay: boolean,
  ): Promise<void> {
    const req = new Request(enableLowDelay ? [120] : [0], bBroadcast, 'SetSenderLowDelayEnable');
    req.destination = addr;
    req.address = AddressMapping.LowDelayAddr;
    await this.connection.send(req);
  }
  // #21420
  async FuncCard_ReadCompanyID(addr: number): Promise<number> {
    const req = new Request(AddressMapping.FuncCard_CompanyIDOccupancy, 'FuncCard_ReadCompanyID');
    req.destination = addr;
    req.address = AddressMapping.FuncCard_CompanyIDAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #21429
  async FuncCard_ReadCompanyID_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.FuncCard_CompanyIDOccupancy, 'FuncCard_ReadCompanyID_1');
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_CompanyIDAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #21449
  async FuncCard_ReadFuncCardModle(addr: number): Promise<number> {
    const req = new Request(AddressMapping.FuncCard_ModleOccupancy, 'FuncCard_ReadFuncCardModle');
    req.destination = addr;
    req.address = AddressMapping.FuncCard_ModleAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #21458
  async FuncCard_ReadFuncCardModle_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.FuncCard_ModleOccupancy, 'FuncCard_ReadFuncCardModle_1');
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_ModleAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #21478
  async FuncCard_ReadGoldenFPGAVersion(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_GoldenFPGAVersionOccupancy,
      'FuncCard_ReadGoldenFPGAVersion',
    );
    req.destination = addr;
    req.address = AddressMapping.FuncCard_GoldenFPGAVersionAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #21487
  async FuncCard_ReadGoldenFPGAVersion_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_GoldenFPGAVersionOccupancy,
      'FuncCard_ReadGoldenFPGAVersion_1',
    );
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_GoldenFPGAVersionAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #21507
  async FuncCard_ReadIsMonitorCardExist(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_IsMonitorCardExistOccupancy,
      'FuncCard_ReadIsMonitorCardExist',
    );
    req.destination = addr;
    req.address = AddressMapping.FuncCard_IsMonitorCardExistAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #21516
  async FuncCard_ReadIsMonitorCardExist_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_IsMonitorCardExistOccupancy,
      'FuncCard_ReadIsMonitorCardExist_1',
    );
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_IsMonitorCardExistAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #21548
  async FuncCard_ReadMonitorCardModle(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_MonitorCardModleOccupancy,
      'FuncCard_ReadMonitorCardModle',
    );
    req.destination = addr;
    req.address = AddressMapping.FuncCard_MonitorCardModleAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #21557
  async FuncCard_ReadMonitorCardModle_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_MonitorCardModleOccupancy,
      'FuncCard_ReadMonitorCardModle_1',
    );
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_MonitorCardModleAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #21577
  async FuncCard_ReadMonitorFPGAVersion(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_MonitorFPGAVersionOccupancy,
      'FuncCard_ReadMonitorFPGAVersion',
    );
    req.destination = addr;
    req.address = AddressMapping.FuncCard_MonitorFPGAVersionAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #21586
  async FuncCard_ReadMonitorFPGAVersion_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_MonitorFPGAVersionOccupancy,
      'FuncCard_ReadMonitorFPGAVersion_1',
    );
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_MonitorFPGAVersionAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #21606
  async FuncCard_ReadFuncCardFPGALength(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_FPGALengthOccupancy,
      'FuncCard_ReadFuncCardFPGALength',
    );
    req.destination = addr;
    req.address = AddressMapping.FuncCard_FPGALengthAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #21615
  async FuncCard_ReadFuncCardFPGALength_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_FPGALengthOccupancy,
      'FuncCard_ReadFuncCardFPGALength_1',
    );
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_FPGALengthAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #21635
  async FuncCard_SetFuncCardFPGALength(
    addr: number,
    bBroadcast: boolean,
    fpgaLength: number,
  ): Promise<void> {
    const $data = encodeUIntLE(fpgaLength, AddressMapping.FuncCard_FPGALengthOccupancy);
    const req = new Request($data, bBroadcast, 'FuncCard_SetFuncCardFPGALength');
    req.destination = addr;
    req.address = AddressMapping.FuncCard_FPGALengthAddr;
    await this.connection.send(req);
  }
  // #21645
  async FuncCard_SetFuncCardFPGALength_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
    bBroadcast: boolean,
    fpgaLength: number,
  ): Promise<void> {
    const $data = encodeUIntLE(fpgaLength, AddressMapping.FuncCard_FPGALengthOccupancy);
    const req = new Request($data, bBroadcast, 'FuncCard_SetFuncCardFPGALength_1');
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_FPGALengthAddr;
    await this.connection.send(req);
  }
  // #21655
  async FuncCard_ReadFuncCardFPGAVersion(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_FPGAVersionOccupancy,
      'FuncCard_ReadFuncCardFPGAVersion',
    );
    req.destination = addr;
    req.address = AddressMapping.FuncCard_FPGAVersionAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #21664
  async FuncCard_ReadFuncCardFPGAVersion_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_FPGAVersionOccupancy,
      'FuncCard_ReadFuncCardFPGAVersion_1',
    );
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_FPGAVersionAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #21684
  async FuncCard_SetFuncCardFPGAVersion(
    addr: number,
    bBroadcast: boolean,
    fpgaVersion: number,
  ): Promise<void> {
    const $data = encodeUIntLE(fpgaVersion, AddressMapping.FuncCard_FPGAVersionOccupancy);
    const req = new Request($data, bBroadcast, 'FuncCard_SetFuncCardFPGAVersion');
    req.destination = addr;
    req.address = AddressMapping.FuncCard_FPGAVersionAddr;
    await this.connection.send(req);
  }
  // #21694
  async FuncCard_SetFuncCardFPGAVersion_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
    bBroadcast: boolean,
    fpgaVersion: number,
  ): Promise<void> {
    const $data = encodeUIntLE(fpgaVersion, AddressMapping.FuncCard_FPGAVersionOccupancy);
    const req = new Request($data, bBroadcast, 'FuncCard_SetFuncCardFPGAVersion_1');
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_FPGAVersionAddr;
    await this.connection.send(req);
  }
  // #21704
  async FuncCard_ReadFuncCardFPGADescription(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.FuncCard_FPGADescriptionnOccupancy,
      'FuncCard_ReadFuncCardFPGADescription',
    );
    req.destination = addr;
    req.address = AddressMapping.FuncCard_FPGADescriptionAddr;
    return (await this.connection.send(req)).data;
  }
  // #21713
  async FuncCard_ReadFuncCardFPGADescription_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.FuncCard_FPGADescriptionnOccupancy,
      'FuncCard_ReadFuncCardFPGADescription_1',
    );
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_FPGADescriptionAddr;
    return (await this.connection.send(req)).data;
  }
  // #21735
  async FuncCard_SetFuncCardFPGADescription(
    addr: number,
    bBroadcast: boolean,
    funcCard_FPGADescription: number[] | Buffer,
  ): Promise<void> {
    if (funcCard_FPGADescription.length !== AddressMapping.FuncCard_FPGADescriptionnOccupancy)
      throw new TypeError(`Invalid buffer size: ${funcCard_FPGADescription.length}`);
    const req = new Request(
      funcCard_FPGADescription,
      bBroadcast,
      'FuncCard_SetFuncCardFPGADescription',
    );
    req.destination = addr;
    req.address = AddressMapping.FuncCard_FPGADescriptionAddr;
    await this.connection.send(req);
  }
  // #21744
  async FuncCard_SetFuncCardFPGADescription_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
    bBroadcast: boolean,
    funcCard_FPGADescription: number[] | Buffer,
  ): Promise<void> {
    if (funcCard_FPGADescription.length !== AddressMapping.FuncCard_FPGADescriptionnOccupancy)
      throw new TypeError(`Invalid buffer size: ${funcCard_FPGADescription.length}`);
    const req = new Request(
      funcCard_FPGADescription,
      bBroadcast,
      'FuncCard_SetFuncCardFPGADescription_1',
    );
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_FPGADescriptionAddr;
    await this.connection.send(req);
  }
  // #21800
  async FuncCard_SetFPGAData(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
    offset: number,
  ): Promise<void> {
    const req = new Request(data, bBroadcast, 'FuncCard_SetFPGAData');
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_FPGALengthAddr + offset;
    await this.connection.send(req);
  }
  // #21809
  async FuncCard_ReadFuncCardMCULength(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_MCUProgramLengthOccupancy,
      'FuncCard_ReadFuncCardMCULength',
    );
    req.destination = addr;
    req.address = AddressMapping.FuncCard_MCUProgramLengthAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #21818
  async FuncCard_ReadFuncCardMCULength_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_MCUProgramLengthOccupancy,
      'FuncCard_ReadFuncCardMCULength_1',
    );
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_MCUProgramLengthAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #21838
  async FuncCard_SetFuncCardMCULength(
    addr: number,
    bBroadcast: boolean,
    mcuLength: number,
  ): Promise<void> {
    const $data = encodeUIntLE(mcuLength, AddressMapping.FuncCard_MCUProgramLengthOccupancy);
    const req = new Request($data, bBroadcast, 'FuncCard_SetFuncCardMCULength');
    req.destination = addr;
    req.address = AddressMapping.FuncCard_MCUProgramLengthAddr;
    await this.connection.send(req);
  }
  // #21848
  async FuncCard_SetFuncCardMCULength_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
    bBroadcast: boolean,
    mcuLength: number,
  ): Promise<void> {
    const $data = encodeUIntLE(mcuLength, AddressMapping.FuncCard_MCUProgramLengthOccupancy);
    const req = new Request($data, bBroadcast, 'FuncCard_SetFuncCardMCULength_1');
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_MCUProgramLengthAddr;
    await this.connection.send(req);
  }
  // #21858
  async FuncCard_ReadFuncCardMCUVersion(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_MCUVersionOccupancy,
      'FuncCard_ReadFuncCardMCUVersion',
    );
    req.destination = addr;
    req.address = AddressMapping.FuncCard_MCUVersionAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #21867
  async FuncCard_ReadFuncCardMCUVersion_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_MCUVersionOccupancy,
      'FuncCard_ReadFuncCardMCUVersion_1',
    );
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_MCUVersionAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #21887
  async FuncCard_SetFuncCardMCUVersion(
    addr: number,
    bBroadcast: boolean,
    mcuVersion: number,
  ): Promise<void> {
    const $data = encodeUIntLE(mcuVersion, AddressMapping.FuncCard_MCUVersionOccupancy);
    const req = new Request($data, bBroadcast, 'FuncCard_SetFuncCardMCUVersion');
    req.destination = addr;
    req.address = AddressMapping.FuncCard_MCUVersionAddr;
    await this.connection.send(req);
  }
  // #21897
  async FuncCard_SetFuncCardMCUVersion_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
    bBroadcast: boolean,
    mcuVersion: number,
  ): Promise<void> {
    const $data = encodeUIntLE(mcuVersion, AddressMapping.FuncCard_MCUVersionOccupancy);
    const req = new Request($data, bBroadcast, 'FuncCard_SetFuncCardMCUVersion_1');
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_MCUVersionAddr;
    await this.connection.send(req);
  }
  // #21907
  async FuncCard_ReadFuncCardMCUDescription(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.FuncCard_MCUDescriptionOccupancy,
      'FuncCard_ReadFuncCardMCUDescription',
    );
    req.destination = addr;
    req.address = AddressMapping.FuncCard_MCUDescriptionAddr;
    return (await this.connection.send(req)).data;
  }
  // #21916
  async FuncCard_ReadFuncCardMCUDescription_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.FuncCard_MCUDescriptionOccupancy,
      'FuncCard_ReadFuncCardMCUDescription_1',
    );
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_MCUDescriptionAddr;
    return (await this.connection.send(req)).data;
  }
  // #21938
  async FuncCard_SetFuncCardMCUDescription(
    addr: number,
    bBroadcast: boolean,
    funcCard_MCUDescription: number[] | Buffer,
  ): Promise<void> {
    if (funcCard_MCUDescription.length !== AddressMapping.FuncCard_MCUDescriptionOccupancy)
      throw new TypeError(`Invalid buffer size: ${funcCard_MCUDescription.length}`);
    const req = new Request(
      funcCard_MCUDescription,
      bBroadcast,
      'FuncCard_SetFuncCardMCUDescription',
    );
    req.destination = addr;
    req.address = AddressMapping.FuncCard_MCUDescriptionAddr;
    await this.connection.send(req);
  }
  // #21947
  async FuncCard_SetFuncCardMCUDescription_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
    bBroadcast: boolean,
    mcuDescription: number[] | Buffer,
  ): Promise<void> {
    if (mcuDescription.length !== AddressMapping.FuncCard_MCUDescriptionOccupancy)
      throw new TypeError(`Invalid buffer size: ${mcuDescription.length}`);
    const req = new Request(mcuDescription, bBroadcast, 'FuncCard_SetFuncCardMCUDescription_1');
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_MCUDescriptionAddr;
    await this.connection.send(req);
  }
  // #22003
  async FuncCard_SetRebootBootFpgaProgram(
    addr: number,
    bBroadcast: boolean,
    funcCardModle: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      funcCardModle,
      AddressMapping.FuncCard_RebootBootFpgaProgramOccupancy,
    );
    const req = new Request($data, bBroadcast, 'FuncCard_SetRebootBootFpgaProgram');
    req.destination = addr;
    req.address = AddressMapping.FuncCard_RebootBootFpgaProgramAddr;
    await this.connection.send(req);
  }
  // #22013
  async FuncCard_SetRebootBootFpgaProgram_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
    bBroadcast: boolean,
    funcCardModle: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      funcCardModle,
      AddressMapping.FuncCard_RebootBootFpgaProgramOccupancy,
    );
    const req = new Request($data, bBroadcast, 'FuncCard_SetRebootBootFpgaProgram_1');
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_RebootBootFpgaProgramAddr;
    await this.connection.send(req);
  }
  // #22023
  async FuncCard_SetRebootAppFpgaProgram(
    addr: number,
    bBroadcast: boolean,
    funcCardModle: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      funcCardModle,
      AddressMapping.FuncCard_RebootAppFpgaProgramOccupancy,
    );
    const req = new Request($data, bBroadcast, 'FuncCard_SetRebootAppFpgaProgram');
    req.destination = addr;
    req.address = AddressMapping.FuncCard_RebootAppFpgaProgramAddr;
    await this.connection.send(req);
  }
  // #22033
  async FuncCard_SetRebootAppFpgaProgram_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
    bBroadcast: boolean,
    funcCardModle: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      funcCardModle,
      AddressMapping.FuncCard_RebootAppFpgaProgramOccupancy,
    );
    const req = new Request($data, bBroadcast, 'FuncCard_SetRebootAppFpgaProgram_1');
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_RebootAppFpgaProgramAddr;
    await this.connection.send(req);
  }
  // #22043
  async FuncCard_SetStoreFpgaBootProgram(
    addr: number,
    bBroadcast: boolean,
    funcCardModle: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      funcCardModle,
      AddressMapping.FuncCard_StoreFpgaBootProgramOccupancy,
    );
    const req = new Request($data, bBroadcast, 'FuncCard_SetStoreFpgaBootProgram');
    req.destination = addr;
    req.address = AddressMapping.FuncCard_StoreFpgaBootProgramAddr;
    await this.connection.send(req);
  }
  // #22053
  async FuncCard_SetStoreFpgaBootProgram_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
    bBroadcast: boolean,
    funcCardModle: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      funcCardModle,
      AddressMapping.FuncCard_StoreFpgaBootProgramOccupancy,
    );
    const req = new Request($data, bBroadcast, 'FuncCard_SetStoreFpgaBootProgram_1');
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_StoreFpgaBootProgramAddr;
    await this.connection.send(req);
  }
  // #22063
  async FuncCard_SetStoreFpgaAppProgram(
    addr: number,
    bBroadcast: boolean,
    funcCardModle: number,
  ): Promise<void> {
    const $data = encodeUIntLE(funcCardModle, AddressMapping.FuncCard_StoreFpgaAppProgramOccupancy);
    const req = new Request($data, bBroadcast, 'FuncCard_SetStoreFpgaAppProgram');
    req.destination = addr;
    req.address = AddressMapping.FuncCard_StoreFpgaAppProgramAddr;
    await this.connection.send(req);
  }
  // #22073
  async FuncCard_SetStoreFpgaAppProgram_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
    bBroadcast: boolean,
    funcCardModle: number,
  ): Promise<void> {
    const $data = encodeUIntLE(funcCardModle, AddressMapping.FuncCard_StoreFpgaAppProgramOccupancy);
    const req = new Request($data, bBroadcast, 'FuncCard_SetStoreFpgaAppProgram_1');
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_StoreFpgaAppProgramAddr;
    await this.connection.send(req);
  }
  // #22083
  async FuncCard_ReadTempInfoOfFuncCard(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_TempInfoOfFuncCardOccupancy,
      'FuncCard_ReadTempInfoOfFuncCard',
    );
    req.destination = addr;
    req.address = AddressMapping.FuncCard_TempInfoOfFuncCardAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #22092
  async FuncCard_ReadTempInfoOfFuncCard_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_TempInfoOfFuncCardOccupancy,
      'FuncCard_ReadTempInfoOfFuncCard_1',
    );
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_TempInfoOfFuncCardAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #22121
  async FuncCard_ReadHumiOfFuncCard(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_HumidityOfFuncCardOccupancy,
      'FuncCard_ReadHumiOfFuncCard',
    );
    req.destination = addr;
    req.address = AddressMapping.FuncCard_HumidityOfFuncCardAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #22130
  async FuncCard_ReadHumiOfFuncCard_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_HumidityOfFuncCardOccupancy,
      'FuncCard_ReadHumiOfFuncCard_1',
    );
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_HumidityOfFuncCardAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #22153
  async FuncCard_ReadVoltageOfFuncCard(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_VoltageOfFuncCardOccupancy,
      'FuncCard_ReadVoltageOfFuncCard',
    );
    req.destination = addr;
    req.address = AddressMapping.FuncCard_VoltageOfFuncCardAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #22162
  async FuncCard_ReadVoltageOfFuncCard_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_VoltageOfFuncCardOccupancy,
      'FuncCard_ReadVoltageOfFuncCard_1',
    );
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_VoltageOfFuncCardAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #22185
  async FuncCard_ReadLinkStateOfMonitorCard(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_LinkStateOfMonitorCardOccupancy,
      'FuncCard_ReadLinkStateOfMonitorCard',
    );
    req.destination = addr;
    req.address = AddressMapping.FuncCard_LinkStateOfMonitorCardAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #22194
  async FuncCard_ReadLinkStateOfMonitorCard_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_LinkStateOfMonitorCardOccupancy,
      'FuncCard_ReadLinkStateOfMonitorCard_1',
    );
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_LinkStateOfMonitorCardAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #22219
  async FuncCard_ReadTempInfoOfMonitorCard(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_TempInfoOfMonitorCardOccupancy,
      'FuncCard_ReadTempInfoOfMonitorCard',
    );
    req.destination = addr;
    req.address = AddressMapping.FuncCard_TempInfoOfMonitorCardAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #22228
  async FuncCard_ReadTempInfoOfMonitorCard_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_TempInfoOfMonitorCardOccupancy,
      'FuncCard_ReadTempInfoOfMonitorCard_1',
    );
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_TempInfoOfMonitorCardAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #22257
  async FuncCard_ReadHumiOfMonitorCard(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_HumiOfMonitorCardOccupancy,
      'FuncCard_ReadHumiOfMonitorCard',
    );
    req.destination = addr;
    req.address = AddressMapping.FuncCard_HumiOfMonitorCardAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #22266
  async FuncCard_ReadHumiOfMonitorCard_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_HumiOfMonitorCardOccupancy,
      'FuncCard_ReadHumiOfMonitorCard_1',
    );
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_HumiOfMonitorCardAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #22289
  async FuncCard_ReadSmokeWarningOfMonitorCard(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_SmokeWarningOfMonitorCardOccupancy,
      'FuncCard_ReadSmokeWarningOfMonitorCard',
    );
    req.destination = addr;
    req.address = AddressMapping.FuncCard_SmokeWarningOfMonitorCardAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #22298
  async FuncCard_ReadSmokeWarningOfMonitorCard_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_SmokeWarningOfMonitorCardOccupancy,
      'FuncCard_ReadSmokeWarningOfMonitorCard_1',
    );
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_SmokeWarningOfMonitorCardAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #22330
  async FuncCard_ReadFanSpeedOfMonitorCard(
    addr: number,
    readCountOfFan: number,
    beginIdnexOfFan: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.FuncCard_FanSpeedOfMonitorCardOccupancy * readCountOfFan,
      'FuncCard_ReadFanSpeedOfMonitorCard',
    );
    req.destination = addr;
    req.address =
      AddressMapping.FuncCard_FanSpeedOfMonitorCardAddr +
      AddressMapping.FuncCard_FanSpeedOfMonitorCardOccupancy * beginIdnexOfFan;
    return (await this.connection.send(req)).data;
  }
  // #22343
  async FuncCard_ReadFanSpeedOfMonitorCard_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
    readCountOfFan: number,
    beginIdnexOfFan: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.FuncCard_FanSpeedOfMonitorCardOccupancy * readCountOfFan,
      'FuncCard_ReadFanSpeedOfMonitorCard_1',
    );
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address =
      AddressMapping.FuncCard_FanSpeedOfMonitorCardAddr +
      AddressMapping.FuncCard_FanSpeedOfMonitorCardOccupancy * beginIdnexOfFan;
    return (await this.connection.send(req)).data;
  }
  // #22375
  async FuncCard_ReadVoltageOfMonitorCard(
    addr: number,
    readCountOfValtage: number,
    beginIdnexOfValtage: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.FuncCard_VoltageOfMonitorCardOccupancy * readCountOfValtage,
      'FuncCard_ReadVoltageOfMonitorCard',
    );
    req.destination = addr;
    req.address =
      AddressMapping.FuncCard_VoltageOfMonitorCardAddr +
      AddressMapping.FuncCard_VoltageOfMonitorCardOccupancy * beginIdnexOfValtage;
    return (await this.connection.send(req)).data;
  }
  // #22388
  async FuncCard_ReadVoltageOfMonitorCard_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
    readCountOfValtage: number,
    beginIdnexOfValtage: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.FuncCard_VoltageOfMonitorCardOccupancy * readCountOfValtage,
      'FuncCard_ReadVoltageOfMonitorCard_1',
    );
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address =
      AddressMapping.FuncCard_VoltageOfMonitorCardAddr +
      AddressMapping.FuncCard_VoltageOfMonitorCardOccupancy * beginIdnexOfValtage;
    return (await this.connection.send(req)).data;
  }
  // #22420
  async FuncCard_ReadFuncCardAllStatus(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_FuncCardAllStatusOccupancy,
      'FuncCard_ReadFuncCardAllStatus',
    );
    req.destination = addr;
    req.address = AddressMapping.FuncCard_FuncCardAllStatusAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #22429
  async FuncCard_ReadFuncCardAllStatus_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_FuncCardAllStatusOccupancy,
      'FuncCard_ReadFuncCardAllStatus_1',
    );
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_FuncCardAllStatusAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #22472
  async FuncCard_ReadMonitorCardAllInfo(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.FuncCard_MonitorCardAllInfoOccupancy,
      'FuncCard_ReadMonitorCardAllInfo',
    );
    req.destination = addr;
    req.address = AddressMapping.FuncCard_MonitorCardAllInfoAddr;
    return (await this.connection.send(req)).data;
  }
  // #22481
  async FuncCard_ReadMonitorCardAllInfo_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.FuncCard_MonitorCardAllInfoOccupancy,
      'FuncCard_ReadMonitorCardAllInfo_1',
    );
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_MonitorCardAllInfoAddr;
    return (await this.connection.send(req)).data;
  }
  // #22564
  async FuncCard_ReadMonitorCardAllStatus(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.FuncCard_MonitorCardAllStatusOccupancy,
      'FuncCard_ReadMonitorCardAllStatus',
    );
    req.destination = addr;
    req.address = AddressMapping.FuncCard_MonitorCardAllStatusAddr;
    return (await this.connection.send(req)).data;
  }
  // #22573
  async FuncCard_ReadMonitorCardAllStatus_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.FuncCard_MonitorCardAllStatusOccupancy,
      'FuncCard_ReadMonitorCardAllStatus_1',
    );
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_MonitorCardAllStatusAddr;
    return (await this.connection.send(req)).data;
  }
  // #22645
  async FuncCard_ReadTimeOnFuncCard(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.FuncCard_TimeOnFuncCardOccupancy,
      'FuncCard_ReadTimeOnFuncCard',
    );
    req.destination = addr;
    req.address = AddressMapping.FuncCard_TimeOnFuncCardAddr;
    return (await this.connection.send(req)).data;
  }
  // #22654
  async FuncCard_ReadTimeOnFuncCard_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.FuncCard_TimeOnFuncCardOccupancy,
      'FuncCard_ReadTimeOnFuncCard_1',
    );
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_TimeOnFuncCardAddr;
    return (await this.connection.send(req)).data;
  }
  // #22680
  async FuncCard_SetTimeOnFuncCard(
    addr: number,
    bBroadcast: boolean,
    timeOnfuncCard: Date,
  ): Promise<void> {
    let data: Buffer | null;
    data = (($timeOnfuncCard1: Date) => {
      let $data1: Buffer | null;
      $data1 = Buffer.alloc(AddressMapping.FuncCard_TimeOnFuncCardOccupancy);
      $data1.writeUInt8(
        (($data2: number) => ((((($data2 / 10) | 0) << 4) + (($data2 % 10) | 0)) | 0) & 255)(
          ($timeOnfuncCard1.getFullYear() - 2000) | 0,
        ) & 255,
        AddressMapping.FuncCard_TimeYearStartIndex,
      );
      $data1.writeUInt8(
        (($data3: number) => ((((($data3 / 10) | 0) << 4) + (($data3 % 10) | 0)) | 0) & 255)(
          $timeOnfuncCard1.getMonth() + 1,
        ) & 255,
        AddressMapping.FuncCard_TimeMonthStartIndex,
      );
      $data1.writeUInt8(
        (($data4: number) => ((((($data4 / 10) | 0) << 4) + (($data4 % 10) | 0)) | 0) & 255)(
          $timeOnfuncCard1.getDate(),
        ) & 255,
        AddressMapping.FuncCard_TimeDayStartIndex,
      );
      $data1.writeUInt8(
        (($data5: number) => ((((($data5 / 10) | 0) << 4) + (($data5 % 10) | 0)) | 0) & 255)(
          ($timeOnfuncCard1.getDay() + 1) | 0 | 0,
        ) & 255,
        AddressMapping.FuncCard_TimeWeekDayStartIndex,
      );
      $data1.writeUInt8(
        (($data6: number) => ((((($data6 / 10) | 0) << 4) + (($data6 % 10) | 0)) | 0) & 255)(
          $timeOnfuncCard1.getHours(),
        ) & 255,
        AddressMapping.FuncCard_TimeHourStartIndex,
      );
      $data1.writeUInt8(
        (($data7: number) => ((((($data7 / 10) | 0) << 4) + (($data7 % 10) | 0)) | 0) & 255)(
          $timeOnfuncCard1.getMinutes(),
        ) & 255,
        AddressMapping.FuncCard_TimeMinuteStartIndex,
      );
      $data1.writeUInt8(
        (($data8: number) => ((((($data8 / 10) | 0) << 4) + (($data8 % 10) | 0)) | 0) & 255)(
          $timeOnfuncCard1.getSeconds(),
        ) & 255,
        AddressMapping.FuncCard_TimeSecondStartIndex,
      );
      if ($data1 === null) throw new RangeError('Invalid MakeTimeOnFuncCardBytes argument');
      return $data1;
    })(timeOnfuncCard);
    let num: number = (AddressMapping.FuncCard_TimeOnFuncCardAddr >>> 16) & 65535;
    let num2: number = AddressMapping.FuncCard_TimeOnFuncCardAddr & 65535;
    if (data.length !== AddressMapping.FuncCard_TimeOnFuncCardOccupancy)
      throw new RangeError('Invalid payload length');
    const req = new Request(data, bBroadcast, 'FuncCard_SetTimeOnFuncCard');
    req.destination = addr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #22691
  async FuncCard_SetTimeOnFuncCard_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
    bBroadcast: boolean,
    timeOnfuncCard: Date,
  ): Promise<void> {
    let data: Buffer | null;
    data = (($timeOnfuncCard1: Date) => {
      let $data1: Buffer | null;
      $data1 = Buffer.alloc(AddressMapping.FuncCard_TimeOnFuncCardOccupancy);
      $data1.writeUInt8(
        (($data2: number) => ((((($data2 / 10) | 0) << 4) + (($data2 % 10) | 0)) | 0) & 255)(
          ($timeOnfuncCard1.getFullYear() - 2000) | 0,
        ) & 255,
        AddressMapping.FuncCard_TimeYearStartIndex,
      );
      $data1.writeUInt8(
        (($data3: number) => ((((($data3 / 10) | 0) << 4) + (($data3 % 10) | 0)) | 0) & 255)(
          $timeOnfuncCard1.getMonth() + 1,
        ) & 255,
        AddressMapping.FuncCard_TimeMonthStartIndex,
      );
      $data1.writeUInt8(
        (($data4: number) => ((((($data4 / 10) | 0) << 4) + (($data4 % 10) | 0)) | 0) & 255)(
          $timeOnfuncCard1.getDate(),
        ) & 255,
        AddressMapping.FuncCard_TimeDayStartIndex,
      );
      $data1.writeUInt8(
        (($data5: number) => ((((($data5 / 10) | 0) << 4) + (($data5 % 10) | 0)) | 0) & 255)(
          ($timeOnfuncCard1.getDay() + 1) | 0 | 0,
        ) & 255,
        AddressMapping.FuncCard_TimeWeekDayStartIndex,
      );
      $data1.writeUInt8(
        (($data6: number) => ((((($data6 / 10) | 0) << 4) + (($data6 % 10) | 0)) | 0) & 255)(
          $timeOnfuncCard1.getHours(),
        ) & 255,
        AddressMapping.FuncCard_TimeHourStartIndex,
      );
      $data1.writeUInt8(
        (($data7: number) => ((((($data7 / 10) | 0) << 4) + (($data7 % 10) | 0)) | 0) & 255)(
          $timeOnfuncCard1.getMinutes(),
        ) & 255,
        AddressMapping.FuncCard_TimeMinuteStartIndex,
      );
      $data1.writeUInt8(
        (($data8: number) => ((((($data8 / 10) | 0) << 4) + (($data8 % 10) | 0)) | 0) & 255)(
          $timeOnfuncCard1.getSeconds(),
        ) & 255,
        AddressMapping.FuncCard_TimeSecondStartIndex,
      );
      if ($data1 === null) throw new RangeError('Invalid MakeTimeOnFuncCardBytes argument');
      return $data1;
    })(timeOnfuncCard);
    let num: number = (AddressMapping.FuncCard_TimeOnFuncCardAddr >>> 16) & 65535;
    let num2: number = AddressMapping.FuncCard_TimeOnFuncCardAddr & 65535;
    if (data.length !== AddressMapping.FuncCard_TimeOnFuncCardOccupancy)
      throw new RangeError('Invalid payload length');
    const req = new Request(data, bBroadcast, 'FuncCard_SetTimeOnFuncCard_1');
    req.destination = addr;
    req.deviceType = 2 & 255;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #22702
  async FuncCard_ReadPowerPortCtrl(addr: number, powerIndex: number): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_PowerPortCtrlOccupancy,
      'FuncCard_ReadPowerPortCtrl',
    );
    req.destination = addr;
    req.address =
      AddressMapping.FuncCard_PowerPortCtrlAddr +
      powerIndex * AddressMapping.FuncCard_PowerPortCtrlOccupancy;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #22711
  async FuncCard_ReadPowerPortCtrl_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
    powerIndex: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_PowerPortCtrlOccupancy,
      'FuncCard_ReadPowerPortCtrl_1',
    );
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address =
      AddressMapping.FuncCard_PowerPortCtrlAddr +
      powerIndex * AddressMapping.FuncCard_PowerPortCtrlOccupancy;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #22739
  async FuncCard_SetPowerPortCtrl(
    addr: number,
    bBroadcast: boolean,
    powerCtrlMode: PowerOperateTypeEnum,
    powerIndex: number,
  ): Promise<void> {
    const $data = encodeUIntLE(powerCtrlMode, AddressMapping.FuncCard_PowerPortCtrlOccupancy);
    const req = new Request($data, bBroadcast, 'FuncCard_SetPowerPortCtrl');
    req.destination = addr;
    req.address =
      AddressMapping.FuncCard_PowerPortCtrlAddr +
      powerIndex * AddressMapping.FuncCard_PowerPortCtrlOccupancy;
    await this.connection.send(req);
  }
  // #22749
  async FuncCard_SetPowerPortCtrl_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
    bBroadcast: boolean,
    powerCtrlMode: PowerOperateTypeEnum,
    powerIndex: number,
  ): Promise<void> {
    const $data = encodeUIntLE(powerCtrlMode, AddressMapping.FuncCard_PowerPortCtrlOccupancy);
    const req = new Request($data, bBroadcast, 'FuncCard_SetPowerPortCtrl_1');
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address =
      AddressMapping.FuncCard_PowerPortCtrlAddr +
      powerIndex * AddressMapping.FuncCard_PowerPortCtrlOccupancy;
    await this.connection.send(req);
  }
  // #22759
  async FuncCard_ReadAllPowerPortCtrl(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.FuncCard_PowerPortCtrlOccupancy * AddressMapping.FuncCard_PowerPortCtrlNum,
      'FuncCard_ReadAllPowerPortCtrl',
    );
    req.destination = addr;
    req.address = AddressMapping.FuncCard_PowerPortCtrlAddr;
    return (await this.connection.send(req)).data;
  }
  // #22768
  async FuncCard_ReadAllPowerPortCtrl_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.FuncCard_PowerPortCtrlOccupancy * AddressMapping.FuncCard_PowerPortCtrlNum,
      'FuncCard_ReadAllPowerPortCtrl_1',
    );
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_PowerPortCtrlAddr;
    return (await this.connection.send(req)).data;
  }
  // #22800
  async FuncCard_SetAllPowerPortCtrl(
    addr: number,
    bBroadcast: boolean,
    powerIndex: number,
    powerCtrleList: Array<PowerOperateTypeEnum>,
  ): Promise<void> {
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
    const req = new Request(data, bBroadcast, 'FuncCard_SetAllPowerPortCtrl');
    req.destination = addr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #22810
  async FuncCard_SetAllPowerPortCtrl_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
    bBroadcast: boolean,
    powerIndex: number,
    powerCtrleList: Array<PowerOperateTypeEnum>,
  ): Promise<void> {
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
    await this.connection.send(req);
  }
  // #22820
  async FuncCard_ReadPowerOperTime(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.FuncCard_OperPowerOccupancy,
      'FuncCard_ReadPowerOperTime',
    );
    req.destination = addr;
    req.address = AddressMapping.FuncCard_PowerOperTimeAddr;
    return (await this.connection.send(req)).data;
  }
  // #22829
  async FuncCard_ReadPowerOperTime_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.FuncCard_OperPowerOccupancy,
      'FuncCard_ReadPowerOperTime_1',
    );
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_PowerOperTimeAddr;
    return (await this.connection.send(req)).data;
  }
  // #22864
  async FuncCard_SetPowerOperTime(
    addr: number,
    bBroadcast: boolean,
    powerOperTime: Array<{
      CloseTime: Date;
      OpenTime: Date;
    }>,
  ): Promise<void> {
    let data: Buffer | null;
    data = ((
      $powerOperTime1: Array<{
        CloseTime: Date;
        OpenTime: Date;
      }>,
    ) => {
      let $data1: Buffer | null;
      $data1 = Buffer.alloc(AddressMapping.FuncCard_OperPowerOccupancy);
      if (
        $powerOperTime1 === null ||
        $powerOperTime1.length < AddressMapping.FuncCard_OperPowerNum
      ) {
        throw new RangeError('Invalid request arguments');
      }
      let $num1: number = 0;
      for (let $i1 = 0; $i1 < AddressMapping.FuncCard_OperPowerNum; $i1++) {
        $data1.writeUInt8(
          (($data2: number) => ((((($data2 / 10) | 0) << 4) + (($data2 % 10) | 0)) | 0) & 255)(
            setterPayload.at($powerOperTime1, $i1).OpenTime.getHours(),
          ) & 255,
          ($num1 + AddressMapping.FuncCard_OpenTimeHourIndex) | 0,
        );
        $data1.writeUInt8(
          (($data3: number) => ((((($data3 / 10) | 0) << 4) + (($data3 % 10) | 0)) | 0) & 255)(
            setterPayload.at($powerOperTime1, $i1).OpenTime.getMinutes(),
          ) & 255,
          ($num1 + AddressMapping.FuncCard_OpenTimeMinuteIndex) | 0,
        );
        $data1.writeUInt8(
          (($data4: number) => ((((($data4 / 10) | 0) << 4) + (($data4 % 10) | 0)) | 0) & 255)(
            setterPayload.at($powerOperTime1, $i1).OpenTime.getSeconds(),
          ) & 255,
          ($num1 + AddressMapping.FuncCard_OpenTimeSecondIndex) | 0,
        );
        $data1.writeUInt8(
          (($data5: number) => ((((($data5 / 10) | 0) << 4) + (($data5 % 10) | 0)) | 0) & 255)(
            setterPayload.at($powerOperTime1, $i1).CloseTime.getHours(),
          ) & 255,
          ($num1 + AddressMapping.FuncCard_CloseTimeHourIndex) | 0,
        );
        $data1.writeUInt8(
          (($data6: number) => ((((($data6 / 10) | 0) << 4) + (($data6 % 10) | 0)) | 0) & 255)(
            setterPayload.at($powerOperTime1, $i1).CloseTime.getMinutes(),
          ) & 255,
          ($num1 + AddressMapping.FuncCard_CloseTimeMinuteIndex) | 0,
        );
        $data1.writeUInt8(
          (($data7: number) => ((((($data7 / 10) | 0) << 4) + (($data7 % 10) | 0)) | 0) & 255)(
            setterPayload.at($powerOperTime1, $i1).CloseTime.getSeconds(),
          ) & 255,
          ($num1 + AddressMapping.FuncCard_CloseTimeSecondIndex) | 0,
        );
        $num1 =
          ($num1 +
            ((AddressMapping.FuncCard_OpenPowerTimeOccupancy +
              AddressMapping.FuncCard_ClosePowerTimeOccupancy) |
              0)) |
          0;
      }
      if ($data1 === null) throw new RangeError('Invalid MakePowerOperTime argument');
      return $data1;
    })(powerOperTime);
    let num: number = (AddressMapping.FuncCard_PowerOperTimeAddr >>> 16) & 65535;
    let num2: number = AddressMapping.FuncCard_PowerOperTimeAddr & 65535;
    if (data.length !== AddressMapping.FuncCard_OperPowerOccupancy)
      throw new RangeError('Invalid payload length');
    const req = new Request(data, bBroadcast, 'FuncCard_SetPowerOperTime');
    req.destination = addr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #22878
  async FuncCard_SetPowerOperTime_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
    bBroadcast: boolean,
    powerOperTime: Array<{
      CloseTime: Date;
      OpenTime: Date;
    }>,
  ): Promise<void> {
    let data: Buffer | null;
    data = ((
      $powerOperTime1: Array<{
        CloseTime: Date;
        OpenTime: Date;
      }>,
    ) => {
      let $data1: Buffer | null;
      $data1 = Buffer.alloc(AddressMapping.FuncCard_OperPowerOccupancy);
      if (
        $powerOperTime1 === null ||
        $powerOperTime1.length < AddressMapping.FuncCard_OperPowerNum
      ) {
        throw new RangeError('Invalid request arguments');
      }
      let $num1: number = 0;
      for (let $i1 = 0; $i1 < AddressMapping.FuncCard_OperPowerNum; $i1++) {
        $data1.writeUInt8(
          (($data2: number) => ((((($data2 / 10) | 0) << 4) + (($data2 % 10) | 0)) | 0) & 255)(
            setterPayload.at($powerOperTime1, $i1).OpenTime.getHours(),
          ) & 255,
          ($num1 + AddressMapping.FuncCard_OpenTimeHourIndex) | 0,
        );
        $data1.writeUInt8(
          (($data3: number) => ((((($data3 / 10) | 0) << 4) + (($data3 % 10) | 0)) | 0) & 255)(
            setterPayload.at($powerOperTime1, $i1).OpenTime.getMinutes(),
          ) & 255,
          ($num1 + AddressMapping.FuncCard_OpenTimeMinuteIndex) | 0,
        );
        $data1.writeUInt8(
          (($data4: number) => ((((($data4 / 10) | 0) << 4) + (($data4 % 10) | 0)) | 0) & 255)(
            setterPayload.at($powerOperTime1, $i1).OpenTime.getSeconds(),
          ) & 255,
          ($num1 + AddressMapping.FuncCard_OpenTimeSecondIndex) | 0,
        );
        $data1.writeUInt8(
          (($data5: number) => ((((($data5 / 10) | 0) << 4) + (($data5 % 10) | 0)) | 0) & 255)(
            setterPayload.at($powerOperTime1, $i1).CloseTime.getHours(),
          ) & 255,
          ($num1 + AddressMapping.FuncCard_CloseTimeHourIndex) | 0,
        );
        $data1.writeUInt8(
          (($data6: number) => ((((($data6 / 10) | 0) << 4) + (($data6 % 10) | 0)) | 0) & 255)(
            setterPayload.at($powerOperTime1, $i1).CloseTime.getMinutes(),
          ) & 255,
          ($num1 + AddressMapping.FuncCard_CloseTimeMinuteIndex) | 0,
        );
        $data1.writeUInt8(
          (($data7: number) => ((((($data7 / 10) | 0) << 4) + (($data7 % 10) | 0)) | 0) & 255)(
            setterPayload.at($powerOperTime1, $i1).CloseTime.getSeconds(),
          ) & 255,
          ($num1 + AddressMapping.FuncCard_CloseTimeSecondIndex) | 0,
        );
        $num1 =
          ($num1 +
            ((AddressMapping.FuncCard_OpenPowerTimeOccupancy +
              AddressMapping.FuncCard_ClosePowerTimeOccupancy) |
              0)) |
          0;
      }
      if ($data1 === null) throw new RangeError('Invalid MakePowerOperTime argument');
      return $data1;
    })(powerOperTime);
    let num: number = (AddressMapping.FuncCard_PowerOperTimeAddr >>> 16) & 65535;
    let num2: number = AddressMapping.FuncCard_PowerOperTimeAddr & 65535;
    if (data.length !== AddressMapping.FuncCard_OperPowerOccupancy)
      throw new RangeError('Invalid payload length');
    const req = new Request(data, bBroadcast, 'FuncCard_SetPowerOperTime_1');
    req.destination = addr;
    req.deviceType = 2 & 255;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #22892
  async FuncCard_ReadPowerCtrlMode(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_PowerCtrlModeOccupancy,
      'FuncCard_ReadPowerCtrlMode',
    );
    req.destination = addr;
    req.address = AddressMapping.FuncCard_PowerCtrlModeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #22901
  async FuncCard_ReadPowerCtrlMode_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_PowerCtrlModeOccupancy,
      'FuncCard_ReadPowerCtrlMode_1',
    );
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_PowerCtrlModeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #22929
  async FuncCard_SetPowerCtrlMode(
    addr: number,
    bBroadcast: boolean,
    powerCtrlMode: PowerCtrlModeEnum,
  ): Promise<void> {
    const $data = encodeUIntLE(powerCtrlMode, AddressMapping.FuncCard_PowerCtrlModeOccupancy);
    const req = new Request($data, bBroadcast, 'FuncCard_SetPowerCtrlMode');
    req.destination = addr;
    req.address = AddressMapping.FuncCard_PowerCtrlModeAddr;
    await this.connection.send(req);
  }
  // #22939
  async FuncCard_SetPowerCtrlMode_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
    bBroadcast: boolean,
    powerCtrlMode: PowerCtrlModeEnum,
  ): Promise<void> {
    const $data = encodeUIntLE(powerCtrlMode, AddressMapping.FuncCard_PowerCtrlModeOccupancy);
    const req = new Request($data, bBroadcast, 'FuncCard_SetPowerCtrlMode_1');
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_PowerCtrlModeAddr;
    await this.connection.send(req);
  }
  // #22949
  async FuncCard_ReadDelayTime(addr: number): Promise<number> {
    const req = new Request(AddressMapping.FuncCard_DelayTimeOccupancy, 'FuncCard_ReadDelayTime');
    req.destination = addr;
    req.address = AddressMapping.FuncCard_DelayTimeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #22958
  async FuncCard_ReadDelayTime_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.FuncCard_DelayTimeOccupancy, 'FuncCard_ReadDelayTime_1');
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_DelayTimeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #22978
  async FuncCard_SetDelayTime(addr: number, bBroadcast: boolean, delayTime: number): Promise<void> {
    const $data = encodeUIntLE(delayTime, AddressMapping.FuncCard_DelayTimeOccupancy);
    const req = new Request($data, bBroadcast, 'FuncCard_SetDelayTime');
    req.destination = addr;
    req.address = AddressMapping.FuncCard_DelayTimeAddr;
    await this.connection.send(req);
  }
  // #22988
  async FuncCard_SetDelayTime_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
    bBroadcast: boolean,
    delayTime: number,
  ): Promise<void> {
    const $data = encodeUIntLE(delayTime, AddressMapping.FuncCard_DelayTimeOccupancy);
    const req = new Request($data, bBroadcast, 'FuncCard_SetDelayTime_1');
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_DelayTimeAddr;
    await this.connection.send(req);
  }
  // #22998
  async FuncCard_ReadPowerPortCtrlTotal(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_PowerPortCtrlTotalOccupancy,
      'FuncCard_ReadPowerPortCtrlTotal',
    );
    req.destination = addr;
    req.address = AddressMapping.FuncCard_PowerPortCtrlTotalAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #23007
  async FuncCard_ReadPowerPortCtrlTotal_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_PowerPortCtrlTotalOccupancy,
      'FuncCard_ReadPowerPortCtrlTotal_1',
    );
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_PowerPortCtrlTotalAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #23035
  async FuncCard_SetPowerPortCtrlTotal(
    addr: number,
    bBroadcast: boolean,
    operType: PowerOperateTypeEnum,
  ): Promise<void> {
    const $data = encodeUIntLE(operType, AddressMapping.FuncCard_PowerPortCtrlTotalOccupancy);
    const req = new Request($data, bBroadcast, 'FuncCard_SetPowerPortCtrlTotal');
    req.destination = addr;
    req.address = AddressMapping.FuncCard_PowerPortCtrlTotalAddr;
    await this.connection.send(req);
  }
  // #23045
  async FuncCard_SetPowerPortCtrlTotal_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
    bBroadcast: boolean,
    operType: PowerOperateTypeEnum,
  ): Promise<void> {
    const $data = encodeUIntLE(operType, AddressMapping.FuncCard_PowerPortCtrlTotalOccupancy);
    const req = new Request($data, bBroadcast, 'FuncCard_SetPowerPortCtrlTotal_1');
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_PowerPortCtrlTotalAddr;
    await this.connection.send(req);
  }
  // #23055
  async FuncCard_ReadOutDeviceValue(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.FuncCard_ReadOutDeviceOccupancy,
      'FuncCard_ReadOutDeviceValue',
    );
    req.destination = addr;
    req.address = AddressMapping.FuncCard_ReadOutDeviceAddr;
    return (await this.connection.send(req)).data;
  }
  // #23064
  async FuncCard_ReadOutDeviceValue_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.FuncCard_ReadOutDeviceOccupancy,
      'FuncCard_ReadOutDeviceValue_1',
    );
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_ReadOutDeviceAddr;
    return (await this.connection.send(req)).data;
  }
  // #23073
  async FuncCard_ReadOutDeviceValue_2(addr: number, dataLength: number): Promise<Buffer> {
    const req = new Request(dataLength, 'FuncCard_ReadOutDeviceValue_2');
    req.destination = addr;
    req.address = AddressMapping.FuncCard_ReadOutDeviceAddr;
    return (await this.connection.send(req)).data;
  }
  // #23082
  async FuncCard_ReadOutDeviceValue_3(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
    dataLength: number,
  ): Promise<Buffer> {
    const req = new Request(dataLength, 'FuncCard_ReadOutDeviceValue_3');
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_ReadOutDeviceAddr;
    return (await this.connection.send(req)).data;
  }
  // #23123
  async FuncCard_ReadOutTAndHumValue(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.FuncCard_ReadTemAndHumOccupancy,
      'FuncCard_ReadOutTAndHumValue',
    );
    req.destination = addr;
    req.address = AddressMapping.FuncCard_ReadOutDeviceAddr;
    return (await this.connection.send(req)).data;
  }
  // #23132
  async FuncCard_ReadOutTAndHumValue_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.FuncCard_ReadTemAndHumOccupancy,
      'FuncCard_ReadOutTAndHumValue_1',
    );
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_ReadOutDeviceAddr;
    return (await this.connection.send(req)).data;
  }
  // #23194
  async FuncCard_SetOutDevice(
    addr: number,
    bBroadcast: boolean,
    outDeviceAddr: number,
    baudType: BaudRateTypeEnum,
    deviceMode: OutDeviceTypeEnum,
  ): Promise<void> {
    let data: Buffer | null;
    data = ((
      $outDeviceAddr1: number,
      $baudType1: BaudRateTypeEnum,
      $deviceMode1: OutDeviceTypeEnum,
    ) => {
      let $data1: Buffer | null;
      switch ($deviceMode1) {
        case OutDeviceTypeEnum.LightSensor:
          $data1 = Buffer.alloc(AddressMapping.FuncCard_WriteOutDeviceOccupancy);
          $data1.writeUInt8($outDeviceAddr1 & 255, 0);
          $data1.writeUInt8($baudType1 & 255 & 255, 1);
          $data1.writeUInt8(0 & 255, 2);
          setterPayload.copy(
            Buffer.from([85, 170, 1, 2, 128, 255, 129]),
            0,
            $data1,
            AddressMapping.FuncCard_WriteOutDeviceHeaderOccupancy,
            AddressMapping.FuncCard_WriteOutDeviceProtocolOccupancy,
          );
          break;
        case OutDeviceTypeEnum.TemAndHumSesor:
          $data1 = Buffer.alloc(AddressMapping.FuncCard_WriteTAndHumDeviceOccupancy);
          $data1.writeUInt8($outDeviceAddr1 & 255, 0);
          $data1.writeUInt8($baudType1 & 255 & 255, 1);
          $data1.writeUInt8(1 & 255, 2);
          setterPayload.copy(
            Buffer.from([85, 170, 130]),
            0,
            $data1,
            AddressMapping.FuncCard_WriteOutDeviceHeaderOccupancy,
            AddressMapping.FuncCard_WriteTAndHumDeviceProtocolOccupancy,
          );
          break;
        case OutDeviceTypeEnum.Emitter_3D:
          $data1 = Buffer.alloc(AddressMapping.FuncCard_WriteOutDeviceOccupancy);
          $data1.writeUInt8($outDeviceAddr1 & 255, 0);
          $data1.writeUInt8($baudType1 & 255 & 255, 1);
          $data1.writeUInt8(2 & 255, 2);
          setterPayload.copy(
            Buffer.from([85, 170, 1, 2, 128, 255, 129]),
            0,
            $data1,
            AddressMapping.FuncCard_WriteOutDeviceHeaderOccupancy,
            AddressMapping.FuncCard_WriteOutDeviceProtocolOccupancy,
          );
          break;
        case OutDeviceTypeEnum.TemperatureSensor:
          $data1 = Buffer.alloc(AddressMapping.FuncCard_WriteOutDeviceOccupancy);
          $data1.writeUInt8($outDeviceAddr1 & 255, 0);
          $data1.writeUInt8($baudType1 & 255 & 255, 1);
          $data1.writeUInt8(3 & 255, 2);
          setterPayload.copy(
            Buffer.from([85, 170, 1, 2, 128, 255, 129]),
            0,
            $data1,
            AddressMapping.FuncCard_WriteOutDeviceHeaderOccupancy,
            AddressMapping.FuncCard_WriteOutDeviceProtocolOccupancy,
          );
          break;
        case OutDeviceTypeEnum.HumiditySensor:
          $data1 = Buffer.alloc(AddressMapping.FuncCard_WriteOutDeviceOccupancy);
          $data1.writeUInt8($outDeviceAddr1 & 255, 0);
          $data1.writeUInt8($baudType1 & 255 & 255, 1);
          $data1.writeUInt8(4 & 255, 2);
          setterPayload.copy(
            Buffer.from([85, 170, 1, 2, 128, 255, 129]),
            0,
            $data1,
            AddressMapping.FuncCard_WriteOutDeviceHeaderOccupancy,
            AddressMapping.FuncCard_WriteOutDeviceProtocolOccupancy,
          );
          break;
        default:
          throw new RangeError('Invalid request arguments');
      }
      if ($data1 === null) throw new RangeError('Invalid MakeOutDeviceBytes argument');
      return $data1;
    })(outDeviceAddr, baudType, deviceMode);
    let num: number = (AddressMapping.FuncCard_WriteOutDeviceAddr >>> 16) & 65535;
    let num2: number = AddressMapping.FuncCard_WriteOutDeviceAddr & 65535;
    let num3: number = 0;
    switch (deviceMode) {
      case OutDeviceTypeEnum.LightSensor:
      case OutDeviceTypeEnum.Emitter_3D:
      case OutDeviceTypeEnum.TemperatureSensor:
      case OutDeviceTypeEnum.HumiditySensor:
        num3 = AddressMapping.FuncCard_WriteOutDeviceOccupancy;
        break;
      case OutDeviceTypeEnum.TemAndHumSesor:
        num3 = AddressMapping.FuncCard_WriteTAndHumDeviceOccupancy;
        break;
    }
    if (data.length !== num3) throw new RangeError('Invalid payload length');
    const req = new Request(data, bBroadcast, 'FuncCard_SetOutDevice');
    req.destination = addr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #23221
  async FuncCard_SetOutDevice_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
    bBroadcast: boolean,
    outDeviceAddr: number,
    baudType: BaudRateTypeEnum,
    deviceMode: OutDeviceTypeEnum,
  ): Promise<void> {
    let data: Buffer | null;
    data = ((
      $outDeviceAddr1: number,
      $baudType1: BaudRateTypeEnum,
      $deviceMode1: OutDeviceTypeEnum,
    ) => {
      let $data1: Buffer | null;
      switch ($deviceMode1) {
        case OutDeviceTypeEnum.LightSensor:
          $data1 = Buffer.alloc(AddressMapping.FuncCard_WriteOutDeviceOccupancy);
          $data1.writeUInt8($outDeviceAddr1 & 255, 0);
          $data1.writeUInt8($baudType1 & 255 & 255, 1);
          $data1.writeUInt8(0 & 255, 2);
          setterPayload.copy(
            Buffer.from([85, 170, 1, 2, 128, 255, 129]),
            0,
            $data1,
            AddressMapping.FuncCard_WriteOutDeviceHeaderOccupancy,
            AddressMapping.FuncCard_WriteOutDeviceProtocolOccupancy,
          );
          break;
        case OutDeviceTypeEnum.TemAndHumSesor:
          $data1 = Buffer.alloc(AddressMapping.FuncCard_WriteTAndHumDeviceOccupancy);
          $data1.writeUInt8($outDeviceAddr1 & 255, 0);
          $data1.writeUInt8($baudType1 & 255 & 255, 1);
          $data1.writeUInt8(1 & 255, 2);
          setterPayload.copy(
            Buffer.from([85, 170, 130]),
            0,
            $data1,
            AddressMapping.FuncCard_WriteOutDeviceHeaderOccupancy,
            AddressMapping.FuncCard_WriteTAndHumDeviceProtocolOccupancy,
          );
          break;
        case OutDeviceTypeEnum.Emitter_3D:
          $data1 = Buffer.alloc(AddressMapping.FuncCard_WriteOutDeviceOccupancy);
          $data1.writeUInt8($outDeviceAddr1 & 255, 0);
          $data1.writeUInt8($baudType1 & 255 & 255, 1);
          $data1.writeUInt8(2 & 255, 2);
          setterPayload.copy(
            Buffer.from([85, 170, 1, 2, 128, 255, 129]),
            0,
            $data1,
            AddressMapping.FuncCard_WriteOutDeviceHeaderOccupancy,
            AddressMapping.FuncCard_WriteOutDeviceProtocolOccupancy,
          );
          break;
        case OutDeviceTypeEnum.TemperatureSensor:
          $data1 = Buffer.alloc(AddressMapping.FuncCard_WriteOutDeviceOccupancy);
          $data1.writeUInt8($outDeviceAddr1 & 255, 0);
          $data1.writeUInt8($baudType1 & 255 & 255, 1);
          $data1.writeUInt8(3 & 255, 2);
          setterPayload.copy(
            Buffer.from([85, 170, 1, 2, 128, 255, 129]),
            0,
            $data1,
            AddressMapping.FuncCard_WriteOutDeviceHeaderOccupancy,
            AddressMapping.FuncCard_WriteOutDeviceProtocolOccupancy,
          );
          break;
        case OutDeviceTypeEnum.HumiditySensor:
          $data1 = Buffer.alloc(AddressMapping.FuncCard_WriteOutDeviceOccupancy);
          $data1.writeUInt8($outDeviceAddr1 & 255, 0);
          $data1.writeUInt8($baudType1 & 255 & 255, 1);
          $data1.writeUInt8(4 & 255, 2);
          setterPayload.copy(
            Buffer.from([85, 170, 1, 2, 128, 255, 129]),
            0,
            $data1,
            AddressMapping.FuncCard_WriteOutDeviceHeaderOccupancy,
            AddressMapping.FuncCard_WriteOutDeviceProtocolOccupancy,
          );
          break;
        default:
          throw new RangeError('Invalid request arguments');
      }
      if ($data1 === null) throw new RangeError('Invalid MakeOutDeviceBytes argument');
      return $data1;
    })(outDeviceAddr, baudType, deviceMode);
    let num: number = (AddressMapping.FuncCard_WriteOutDeviceAddr >>> 16) & 65535;
    let num2: number = AddressMapping.FuncCard_WriteOutDeviceAddr & 65535;
    let num3: number = 0;
    switch (deviceMode) {
      case OutDeviceTypeEnum.LightSensor:
      case OutDeviceTypeEnum.Emitter_3D:
      case OutDeviceTypeEnum.TemperatureSensor:
      case OutDeviceTypeEnum.HumiditySensor:
        num3 = AddressMapping.FuncCard_WriteOutDeviceOccupancy;
        break;
      case OutDeviceTypeEnum.TemAndHumSesor:
        num3 = AddressMapping.FuncCard_WriteTAndHumDeviceOccupancy;
        break;
    }
    if (data.length !== num3) throw new RangeError('Invalid payload length');
    const req = new Request(data, bBroadcast, 'FuncCard_SetOutDevice_1');
    req.destination = addr;
    req.deviceType = 2 & 255;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #23248
  async FuncCard_SetOutDevice_2(
    addr: number,
    bBroadcast: boolean,
    outDeviceAddr: number,
    baudType: BaudRateTypeEnum,
    otherDeviceProtocol: number[] | Buffer,
  ): Promise<void> {
    const $data = makeOutDeviceBytes(outDeviceAddr, baudType, otherDeviceProtocol);
    const req = new Request($data, bBroadcast, 'FuncCard_SetOutDevice_2');
    req.destination = addr;
    req.address = AddressMapping.FuncCard_WriteOutDeviceAddr;
    await this.connection.send(req);
  }
  // #23262
  async FuncCard_SetOutDevice_3(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
    bBroadcast: boolean,
    outDeviceAddr: number,
    baudType: BaudRateTypeEnum,
    otherDeviceProtocol: number[] | Buffer,
  ): Promise<void> {
    const $data = makeOutDeviceBytes(outDeviceAddr, baudType, otherDeviceProtocol);
    const req = new Request($data, bBroadcast, 'FuncCard_SetOutDevice_3');
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_WriteOutDeviceAddr;
    await this.connection.send(req);
  }
  // #23276
  async FuncCard_SaveToHWOutDevice(addr: number, bBroadcast: boolean): Promise<void> {
    const req = new Request(Buffer.alloc(1), bBroadcast, 'FuncCard_SaveToHWOutDevice');
    req.destination = addr;
    req.address = AddressMapping.FuncCard_SaveToHWOutDeviceAddr;
    await this.connection.send(req);
  }
  // #23286
  async FuncCard_SaveToHWOutDevice_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
    bBroadcast: boolean,
  ): Promise<void> {
    const req = new Request(Buffer.alloc(1), bBroadcast, 'FuncCard_SaveToHWOutDevice_1');
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_SaveToHWOutDeviceAddr;
    await this.connection.send(req);
  }
  // #23296
  async FuncCard_ReadAudioFrequency(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_AudioFrequencyOccupancy,
      'FuncCard_ReadAudioFrequency',
    );
    req.destination = addr;
    req.address = AddressMapping.FuncCard_AudioFrequencyAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #23305
  async FuncCard_ReadAudioFrequency_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.FuncCard_AudioFrequencyOccupancy,
      'FuncCard_ReadAudioFrequency_1',
    );
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_AudioFrequencyAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #23334
  async FuncCard_SetAudioFrequency(
    addr: number,
    bBroadcast: boolean,
    freMode: AudioFrequencyModeEnum,
  ): Promise<void> {
    const req = new Request([freMode], bBroadcast, 'FuncCard_SetAudioFrequency');
    req.destination = addr;
    req.address = AddressMapping.FuncCard_AudioFrequencyAddr;
    await this.connection.send(req);
  }
  // #23345
  async FuncCard_SetAudioFrequency_1(
    addr: number,
    portAddr: number,
    funcCardAddr: number,
    bBroadcast: boolean,
    freMode: AudioFrequencyModeEnum,
  ): Promise<void> {
    const req = new Request([freMode], bBroadcast, 'FuncCard_SetAudioFrequency_1');
    req.destination = addr;
    req.deviceType = 2;
    req.port = portAddr;
    req.rcvIndex = funcCardAddr;
    req.address = AddressMapping.FuncCard_AudioFrequencyAddr;
    await this.connection.send(req);
  }
  // #23356
  async ReadVirtualFrameRate(addr: number): Promise<number> {
    const req = new Request(AddressMapping.VirtualFrameRateOccupancy, 'ReadVirtualFrameRate');
    req.destination = addr;
    req.address = AddressMapping.VirtualFrameRateAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #23376
  async SetVirtualFrameRate(
    addr: number,
    bBroadcast: boolean,
    virtualFrameRate: number,
  ): Promise<void> {
    const $data = encodeUIntLE(virtualFrameRate, AddressMapping.VirtualFrameRateOccupancy);
    const req = new Request($data, bBroadcast, 'SetVirtualFrameRate');
    req.destination = addr;
    req.address = AddressMapping.VirtualFrameRateAddr;
    await this.connection.send(req);
  }
  // #23386
  async ReadVirtualCaptureEnable(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.VirtualCaptureEnableOccupancy,
      'ReadVirtualCaptureEnable',
    );
    req.destination = addr;
    req.address = AddressMapping.VirtualCaptureEnableAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #23414
  async SetVirtualCaptureEnable(
    addr: number,
    bBroadcast: boolean,
    virtualCaptureEnable: boolean,
  ): Promise<void> {
    const $data = encodeUIntLE(
      virtualCaptureEnable ? 5 : 0,
      AddressMapping.VirtualCaptureEnableOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetVirtualCaptureEnable');
    req.destination = addr;
    req.address = AddressMapping.VirtualCaptureEnableAddr;
    await this.connection.send(req);
  }
  // #23429
  async ReadVirtualImageDataSource(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.VirtualImageDataSourceOccupancy,
      'ReadVirtualImageDataSource',
    );
    req.destination = addr;
    req.address = AddressMapping.VirtualImageDataSourceAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #23449
  async SetVirtualImageDataSource(
    addr: number,
    bBroadcast: boolean,
    virtuaImageDataSource: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      virtuaImageDataSource,
      AddressMapping.VirtualImageDataSourceOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetVirtualImageDataSource');
    req.destination = addr;
    req.address = AddressMapping.VirtualImageDataSourceAddr;
    await this.connection.send(req);
  }
  // #23459
  async ReadVirtualSendDataEnable(addr: number): Promise<number> {
    const req = new Request(AddressMapping.VirtualSendEnableOccupancy, 'ReadVirtualSendDataEnable');
    req.destination = addr;
    req.address = AddressMapping.VirtualSendEnableAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #23487
  async SetVirtualSendEnable(
    addr: number,
    bBroadcast: boolean,
    virtualSendEnable: boolean,
  ): Promise<void> {
    const $data = encodeUIntLE(
      virtualSendEnable ? 5 : 0,
      AddressMapping.VirtualSendEnableOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetVirtualSendEnable');
    req.destination = addr;
    req.address = AddressMapping.VirtualSendEnableAddr;
    await this.connection.send(req);
  }
  // #23502
  async ReadWindowBmpTimeoutSet(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.VirtualWindowBmpTimeoutSetOccupancy,
      'ReadWindowBmpTimeoutSet',
    );
    req.destination = addr;
    req.address = AddressMapping.VirtualWindowBmpTimeoutSetAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #23522
  async SetVirtualWindowBmpTimeoutSet(
    addr: number,
    bBroadcast: boolean,
    virtuaWindowBmpTimeoutSet: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      virtuaWindowBmpTimeoutSet,
      AddressMapping.VirtualWindowBmpTimeoutSetOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetVirtualWindowBmpTimeoutSet');
    req.destination = addr;
    req.address = AddressMapping.VirtualWindowBmpTimeoutSetAddr;
    await this.connection.send(req);
  }
  // #23532
  async ReadSender_DistributeEnable(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.DistributeEnableOccupancy,
      'ReadSender_DistributeEnable',
    );
    req.destination = addr;
    req.address = AddressMapping.DistributeEnableAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #23555
  async SetSender_DistributeEnable(
    addr: number,
    bBroadcast: boolean,
    functionType: ModulationModeTypeEnum,
  ): Promise<void> {
    const req = new Request(
      functionType === ModulationModeTypeEnum.TwoToFour ||
        functionType === ModulationModeTypeEnum.OneToEight
        ? [137]
        : functionType === ModulationModeTypeEnum.NoDistributor
          ? [255]
          : [0],
      bBroadcast,
      'SetSender_DistributeEnable',
    );
    req.destination = addr;
    req.address = AddressMapping.DistributeEnableAddr;
    await this.connection.send(req);
  }
  // #23575
  async ReadSender_DistributePortSeting(addr: number): Promise<number> {
    const req = new Request(
      AddressMapping.DistributePortSetingAddrOccupancy,
      'ReadSender_DistributePortSeting',
    );
    req.destination = addr;
    req.address = AddressMapping.DistributePortSetingAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #23597
  async SetSender_DistributePortSeting(
    addr: number,
    bBroadcast: boolean,
    dataValue: number[] | Buffer,
  ): Promise<void> {
    if (dataValue.length !== AddressMapping.DistributePortSetingAddrOccupancy)
      throw new TypeError(`Invalid buffer size: ${dataValue.length}`);
    const req = new Request(dataValue, bBroadcast, 'SetSender_DistributePortSeting');
    req.destination = addr;
    req.address = AddressMapping.DistributePortSetingAddr;
    await this.connection.send(req);
  }
  // #23606
  async ReadSaveDistributeParameters(
    addr: number,
    portAddr: number,
    distributeAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.SaveDistributeParameterOccupancy,
      'ReadSaveDistributeParameters',
    );
    req.destination = addr;
    req.deviceType = 3;
    req.port = portAddr;
    req.rcvIndex = distributeAddr;
    req.address = AddressMapping.SaveDistributeParameterAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #23626
  async SetSaveDistributeParameters(
    addr: number,
    portAddr: number,
    distributeAddr: number,
    bBroadcast: boolean,
    saveSendCardsParameters: number,
  ): Promise<void> {
    const req = new Request([saveSendCardsParameters], bBroadcast, 'SetSaveDistributeParameters');
    req.destination = addr;
    req.deviceType = 3;
    req.port = portAddr;
    req.rcvIndex = distributeAddr;
    req.address = AddressMapping.SaveDistributeParameterAddr;
    await this.connection.send(req);
  }
  // #23637
  async ReadDistributeReturnFactoryValues(
    addr: number,
    portAddr: number,
    distributeAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.DistributeReturnFactoryOccupancy,
      'ReadDistributeReturnFactoryValues',
    );
    req.destination = addr;
    req.deviceType = 3;
    req.port = portAddr;
    req.rcvIndex = distributeAddr;
    req.address = AddressMapping.DistributeReturnFactoryValuesAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #23657
  async SetDistributeReturnFactoryValues(
    addr: number,
    portAddr: number,
    distributeAddr: number,
    bBroadcast: boolean,
    returnFactoryValues: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      returnFactoryValues,
      AddressMapping.DistributeReturnFactoryOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetDistributeReturnFactoryValues');
    req.destination = addr;
    req.deviceType = 3;
    req.port = portAddr;
    req.rcvIndex = distributeAddr;
    req.address = AddressMapping.DistributeReturnFactoryValuesAddr;
    await this.connection.send(req);
  }
  // #23668
  async Distribute_ReadCompanyID(
    addr: number,
    portAddr: number,
    distributeAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.Distribute_CompanyIDOccupancy,
      'Distribute_ReadCompanyID',
    );
    req.destination = addr;
    req.deviceType = 3;
    req.port = portAddr;
    req.rcvIndex = distributeAddr;
    req.address = AddressMapping.Distribute_CompanyIDAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #23688
  async Distribute_ReadDistributeModle(
    addr: number,
    portAddr: number,
    distributeAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.Distribute_ModleOccupancy,
      'Distribute_ReadDistributeModle',
    );
    req.destination = addr;
    req.deviceType = 3;
    req.port = portAddr;
    req.rcvIndex = distributeAddr;
    req.address = AddressMapping.Distribute_ModleAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #23708
  async Distribute_ReadGoldenFPGAVersion(
    addr: number,
    portAddr: number,
    distributeAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.Distribute_GoldenFPGAVersionOccupancy,
      'Distribute_ReadGoldenFPGAVersion',
    );
    req.destination = addr;
    req.deviceType = 3;
    req.port = portAddr;
    req.rcvIndex = distributeAddr;
    req.address = AddressMapping.Distribute_GoldenFPGAVersionAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #23728
  async Distribute_ReadDistributeFPGALength(
    addr: number,
    portAddr: number,
    distributeAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.Distribute_FPGALengthOccupancy,
      'Distribute_ReadDistributeFPGALength',
    );
    req.destination = addr;
    req.deviceType = 3;
    req.port = portAddr;
    req.rcvIndex = distributeAddr;
    req.address = AddressMapping.Distribute_FPGALengthAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #23748
  async Distribute_SetDistributeFPGALength(
    addr: number,
    portAddr: number,
    distributAddr: number,
    bBroadcast: boolean,
    fpgaLength: number,
  ): Promise<void> {
    const $data = encodeUIntLE(fpgaLength, AddressMapping.Distribute_FPGALengthOccupancy);
    const req = new Request($data, bBroadcast, 'Distribute_SetDistributeFPGALength');
    req.destination = addr;
    req.deviceType = 3;
    req.port = portAddr;
    req.rcvIndex = distributAddr;
    req.address = AddressMapping.Distribute_FPGALengthAddr;
    await this.connection.send(req);
  }
  // #23758
  async Distribute_ReadFuncCardFPGAVersion(
    addr: number,
    portAddr: number,
    distributeAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.Distribute_FPGAVersionOccupancy,
      'Distribute_ReadFuncCardFPGAVersion',
    );
    req.destination = addr;
    req.deviceType = 3;
    req.port = portAddr;
    req.rcvIndex = distributeAddr;
    req.address = AddressMapping.Distribute_FPGAVersionAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #23778
  async Distribute_SetFuncCardFPGAVersion(
    addr: number,
    portAddr: number,
    distributeAddr: number,
    bBroadcast: boolean,
    fpgaVersion: number,
  ): Promise<void> {
    const $data = encodeUIntLE(fpgaVersion, AddressMapping.Distribute_FPGAVersionOccupancy);
    const req = new Request($data, bBroadcast, 'Distribute_SetFuncCardFPGAVersion');
    req.destination = addr;
    req.deviceType = 3;
    req.port = portAddr;
    req.rcvIndex = distributeAddr;
    req.address = AddressMapping.Distribute_FPGAVersionAddr;
    await this.connection.send(req);
  }
  // #23788
  async Distribute_ReadDistributeFPGADescription(
    addr: number,
    portAddr: number,
    distributeAddr: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Distribute_FPGADescriptionnOccupancy,
      'Distribute_ReadDistributeFPGADescription',
    );
    req.destination = addr;
    req.deviceType = 3;
    req.port = portAddr;
    req.rcvIndex = distributeAddr;
    req.address = AddressMapping.Distribute_FPGADescriptionAddr;
    return (await this.connection.send(req)).data;
  }
  // #23810
  async Distribute_SetFuncCardFPGADescription(
    addr: number,
    portAddr: number,
    distributeAddr: number,
    bBroadcast: boolean,
    distribute_FPGADescription: number[] | Buffer,
  ): Promise<void> {
    if (distribute_FPGADescription.length !== AddressMapping.Distribute_FPGADescriptionnOccupancy)
      throw new TypeError(`Invalid buffer size: ${distribute_FPGADescription.length}`);
    const req = new Request(
      distribute_FPGADescription,
      bBroadcast,
      'Distribute_SetFuncCardFPGADescription',
    );
    req.destination = addr;
    req.deviceType = 3;
    req.port = portAddr;
    req.rcvIndex = distributeAddr;
    req.address = AddressMapping.Distribute_FPGADescriptionAddr;
    await this.connection.send(req);
  }
  // #23848
  async Distribute_ReadDistributeMCULength(
    addr: number,
    portAddr: number,
    distributeAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.Distribute_MCUProgramLengthOccupancy,
      'Distribute_ReadDistributeMCULength',
    );
    req.destination = addr;
    req.deviceType = 3;
    req.port = portAddr;
    req.rcvIndex = distributeAddr;
    req.address = AddressMapping.Distribute_MCUProgramLengthAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #23868
  async Distribute_SetDistributeMCULength(
    addr: number,
    portAddr: number,
    distributeAddr: number,
    bBroadcast: boolean,
    mcuLength: number,
  ): Promise<void> {
    const $data = encodeUIntLE(mcuLength, AddressMapping.Distribute_MCUProgramLengthOccupancy);
    const req = new Request($data, bBroadcast, 'Distribute_SetDistributeMCULength');
    req.destination = addr;
    req.deviceType = 3;
    req.port = portAddr;
    req.rcvIndex = distributeAddr;
    req.address = AddressMapping.Distribute_MCUProgramLengthAddr;
    await this.connection.send(req);
  }
  // #23878
  async Distribute_ReadDistributeMCUVersion(
    addr: number,
    portAddr: number,
    distributeAddr: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.Distribute_MCUVersionOccupancy,
      'Distribute_ReadDistributeMCUVersion',
    );
    req.destination = addr;
    req.deviceType = 3;
    req.port = portAddr;
    req.rcvIndex = distributeAddr;
    req.address = AddressMapping.Distribute_MCUVersionAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #23898
  async Distribute_SetDistributeMCUVersion(
    addr: number,
    portAddr: number,
    distributeAddr: number,
    bBroadcast: boolean,
    mcuVersion: number,
  ): Promise<void> {
    const $data = encodeUIntLE(mcuVersion, AddressMapping.Distribute_MCUVersionOccupancy);
    const req = new Request($data, bBroadcast, 'Distribute_SetDistributeMCUVersion');
    req.destination = addr;
    req.deviceType = 3;
    req.port = portAddr;
    req.rcvIndex = distributeAddr;
    req.address = AddressMapping.Distribute_MCUVersionAddr;
    await this.connection.send(req);
  }
  // #23908
  async Distribute_ReadDistributeMCUDescription(
    addr: number,
    portAddr: number,
    distributeAddr: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.Distribute_MCUDescriptionOccupancy,
      'Distribute_ReadDistributeMCUDescription',
    );
    req.destination = addr;
    req.deviceType = 3;
    req.port = portAddr;
    req.rcvIndex = distributeAddr;
    req.address = AddressMapping.Distribute_MCUDescriptionAddr;
    return (await this.connection.send(req)).data;
  }
  // #23930
  async Distribute_SetDistributeMCUDescription(
    addr: number,
    portAddr: number,
    distributeAddr: number,
    bBroadcast: boolean,
    mcuDescription: number[] | Buffer,
  ): Promise<void> {
    if (mcuDescription.length !== AddressMapping.Distribute_MCUDescriptionOccupancy)
      throw new TypeError(`Invalid buffer size: ${mcuDescription.length}`);
    const req = new Request(mcuDescription, bBroadcast, 'Distribute_SetDistributeMCUDescription');
    req.destination = addr;
    req.deviceType = 3;
    req.port = portAddr;
    req.rcvIndex = distributeAddr;
    req.address = AddressMapping.Distribute_MCUDescriptionAddr;
    await this.connection.send(req);
  }
  // #23968
  async Distribute_SetRebootBootFpgaProgram(
    addr: number,
    portAddr: number,
    distributeAddr: number,
    bBroadcast: boolean,
    funcCardModle: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      funcCardModle,
      AddressMapping.Distribute_RebootBootFpgaProgramOccupancy,
    );
    const req = new Request($data, bBroadcast, 'Distribute_SetRebootBootFpgaProgram');
    req.destination = addr;
    req.deviceType = 3;
    req.port = portAddr;
    req.rcvIndex = distributeAddr;
    req.address = AddressMapping.Distribute_RebootBootFpgaProgramAddr;
    await this.connection.send(req);
  }
  // #23978
  async Distribute_SetRebootAppFpgaProgram(
    addr: number,
    portAddr: number,
    distributeAddr: number,
    bBroadcast: boolean,
    distributeModle: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      distributeModle,
      AddressMapping.Distribute_RebootAppFpgaProgramOccupancy,
    );
    const req = new Request($data, bBroadcast, 'Distribute_SetRebootAppFpgaProgram');
    req.destination = addr;
    req.deviceType = 3;
    req.port = portAddr;
    req.rcvIndex = distributeAddr;
    req.address = AddressMapping.Distribute_RebootAppFpgaProgramAddr;
    await this.connection.send(req);
  }
  // #23988
  async Distribute_SetStoreFpgaBootProgram(
    addr: number,
    portAddr: number,
    distributeAddr: number,
    bBroadcast: boolean,
    funcCardModle: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      funcCardModle,
      AddressMapping.Distribute_StoreFpgaBootProgramOccupancy,
    );
    const req = new Request($data, bBroadcast, 'Distribute_SetStoreFpgaBootProgram');
    req.destination = addr;
    req.deviceType = 3;
    req.port = portAddr;
    req.rcvIndex = distributeAddr;
    req.address = AddressMapping.Distribute_StoreFpgaBootProgramAddr;
    await this.connection.send(req);
  }
  // #23998
  async Distribute_SetStoreFpgaAppProgram(
    addr: number,
    portAddr: number,
    distributeAddr: number,
    bBroadcast: boolean,
    distributeModle: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      distributeModle,
      AddressMapping.Distribute_StoreFpgaAppProgramOccupancy,
    );
    const req = new Request($data, bBroadcast, 'Distribute_SetStoreFpgaAppProgram');
    req.destination = addr;
    req.deviceType = 3;
    req.port = portAddr;
    req.rcvIndex = distributeAddr;
    req.address = AddressMapping.Distribute_StoreFpgaAppProgramAddr;
    await this.connection.send(req);
  }
  // #24008
  async ReadDistributeEthernetPortScannerX(
    addr: number,
    portAddr: number,
    distributeAddr: number,
    portIndex: number,
    scannerIndex: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.DistributeEthernetPortScannerXOccupancy,
      'ReadDistributeEthernetPortScannerX',
    );
    req.destination = addr;
    req.deviceType = 3;
    req.port = portAddr;
    req.rcvIndex = distributeAddr;
    req.address =
      AddressMapping.DistributeEthernetPortOccupancy * portIndex +
      AddressMapping.DistributeEthernetPortScannerXAddr +
      (AddressMapping.DistributeEthernetPortScannerXOccupancy +
        AddressMapping.DistributeEthernetPortScannerYOccupancy) *
        scannerIndex +
      AddressMapping.DistributeEthernetPortScannerXOccupancy;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #24032
  async SetDistributeEthernetPortScannerX(
    addr: number,
    portAddr: number,
    distributeAddr: number,
    bBroadcast: boolean,
    ethernetPortScannerX: number,
    portIndex: number,
    scannerIndex: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      ethernetPortScannerX,
      AddressMapping.DistributeEthernetPortScannerXOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetDistributeEthernetPortScannerX');
    req.destination = addr;
    req.deviceType = 3;
    req.port = portAddr;
    req.rcvIndex = distributeAddr;
    req.address =
      AddressMapping.DistributeEthernetPortOccupancy * portIndex +
      AddressMapping.DistributeEthernetPortScannerXAddr +
      (AddressMapping.DistributeEthernetPortScannerXOccupancy +
        AddressMapping.DistributeEthernetPortScannerYOccupancy) *
        scannerIndex +
      AddressMapping.DistributeEthernetPortScannerXOccupancy;
    await this.connection.send(req);
  }
  // #24042
  async ReadDistributeEthernetPortScannerY(
    addr: number,
    portAddr: number,
    distributeAddr: number,
    portIndex: number,
    scannerIndex: number,
  ): Promise<number> {
    const req = new Request(
      AddressMapping.DistributeEthernetPortScannerYOccupancy,
      'ReadDistributeEthernetPortScannerY',
    );
    req.destination = addr;
    req.deviceType = 3;
    req.port = portAddr;
    req.rcvIndex = distributeAddr;
    req.address =
      AddressMapping.DistributeEthernetPortOccupancy * portIndex +
      AddressMapping.DistributeEthernetPortScannerYAddr +
      AddressMapping.DistributeEthernetPortScannerYOccupancy +
      (AddressMapping.DistributeEthernetPortScannerXOccupancy +
        AddressMapping.DistributeEthernetPortScannerYOccupancy) *
        scannerIndex;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #24066
  async SetDistributeEthernetPortScannerY(
    addr: number,
    portAddr: number,
    distributeAddr: number,
    bBroadcast: boolean,
    ethernetPortScannerY: number,
    portIndex: number,
    scannerIndex: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      ethernetPortScannerY,
      AddressMapping.DistributeEthernetPortScannerYOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetDistributeEthernetPortScannerY');
    req.destination = addr;
    req.deviceType = 3;
    req.port = portAddr;
    req.rcvIndex = distributeAddr;
    req.address =
      AddressMapping.DistributeEthernetPortOccupancy * portIndex +
      AddressMapping.DistributeEthernetPortScannerYAddr +
      AddressMapping.DistributeEthernetPortScannerYOccupancy +
      (AddressMapping.DistributeEthernetPortScannerXOccupancy +
        AddressMapping.DistributeEthernetPortScannerYOccupancy) *
        scannerIndex;
    await this.connection.send(req);
  }
  // #24076
  async ReadDistributeEthernetPortScannerXY(
    addr: number,
    portAddr: number,
    distributeAddr: number,
    portIndex: number,
    scannerIndex: number,
  ): Promise<Buffer> {
    const req = new Request(
      AddressMapping.DistributeEthernetPortScannerXOccupancy +
        AddressMapping.DistributeEthernetPortScannerYOccupancy,
      'ReadDistributeEthernetPortScannerXY',
    );
    req.destination = addr;
    req.deviceType = 3;
    req.port = portAddr;
    req.rcvIndex = distributeAddr;
    req.address =
      AddressMapping.DistributeEthernetPortOccupancy * portIndex +
      AddressMapping.DistributeEthernetPortScannerXAddr +
      (AddressMapping.DistributeEthernetPortScannerXOccupancy +
        AddressMapping.DistributeEthernetPortScannerYOccupancy) *
        scannerIndex;
    return (await this.connection.send(req)).data;
  }
  // #24103
  async SetDistributeEthernetPortScannerXY(
    addr: number,
    portAddr: number,
    distributeAddr: number,
    bBroadcast: boolean,
    ethernetPortScannerX: number,
    ethernetPortScannerY: number,
    portIndex: number,
    scannerIndex: number,
  ): Promise<void> {
    const $data = encodeUIntLE(
      (ethernetPortScannerX << 16) + ethernetPortScannerY,
      AddressMapping.DistributeEthernetPortScannerXOccupancy +
        AddressMapping.DistributeEthernetPortScannerYOccupancy,
    );
    const req = new Request($data, bBroadcast, 'SetDistributeEthernetPortScannerXY');
    req.destination = addr;
    req.deviceType = 3;
    req.port = portAddr;
    req.rcvIndex = distributeAddr;
    req.address =
      AddressMapping.DistributeEthernetPortOccupancy * portIndex +
      AddressMapping.DistributeEthernetPortScannerXAddr +
      (AddressMapping.DistributeEthernetPortScannerXOccupancy +
        AddressMapping.DistributeEthernetPortScannerYOccupancy) *
        scannerIndex;
    await this.connection.send(req);
  }
  // #24150
  async ReadDistributeNumberOfCardOrScanBoardInPort(
    addr: number,
    portAddr: number,
    distributeAddr: number,
    portIndex: number,
    cardType: CardTypeEnum,
  ): Promise<number> {
    let num: number;
    let num2: number;
    portIndex = (portIndex % 8) | 0;
    if (portIndex > 3) {
      portIndex = (portIndex - 4) | 0;
      num =
        (((AddressMapping.DistributeNumberOfCardOrBoardInPortAddr +
          (Math.imul(portIndex, AddressMapping.DistributeNumOfCardAndBoardInPortOccupancy) | 0) +
          AddressMapping.DistributePortAddr +
          (Math.imul(cardType | 0, AddressMapping.DistributeNumberOfCardOrBoardInPortOccupancy) |
            0)) |
          0) >>
          16) &
        65535;
      num2 =
        ((((AddressMapping.DistributeNumberOfCardOrBoardInPortAddr +
          AddressMapping.DistributePortAddr) >>>
          0) +
          (Math.imul(portIndex, AddressMapping.DistributeNumOfCardAndBoardInPortOccupancy) | 0) +
          (Math.imul(cardType | 0, AddressMapping.DistributeNumberOfCardOrBoardInPortOccupancy) |
            0)) |
          0) &
        65535;
    } else {
      num =
        (((AddressMapping.DistributeNumberOfCardOrBoardInPortAddr +
          (Math.imul(portIndex, AddressMapping.DistributeNumOfCardAndBoardInPortOccupancy) | 0) +
          (Math.imul(cardType | 0, AddressMapping.DistributeNumberOfCardOrBoardInPortOccupancy) |
            0)) |
          0) >>
          16) &
        65535;
      num2 =
        ((AddressMapping.DistributeNumberOfCardOrBoardInPortAddr +
          (Math.imul(portIndex, AddressMapping.DistributeNumOfCardAndBoardInPortOccupancy) | 0) +
          (Math.imul(cardType | 0, AddressMapping.DistributeNumberOfCardOrBoardInPortOccupancy) |
            0)) |
          0) &
        65535;
    }
    const req = new Request(
      AddressMapping.DistributeNumberOfCardOrBoardInPortOccupancy,
      'ReadDistributeNumberOfCardOrScanBoardInPort',
    );
    req.destination = addr;
    req.deviceType = 3;
    req.port = portAddr;
    req.rcvIndex = distributeAddr;
    req.address = num * 65536 + num2;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #24193
  async SetDistributeNumberOfCardOrScanBoardInPort(
    addr: number,
    portAddr: number,
    distributeAddr: number,
    bBroadcast: boolean,
    number: number,
    portIndex: number,
    cardType: CardTypeEnum,
  ): Promise<void> {
    const $data = encodeUIntLE(number, AddressMapping.DistributeNumberOfCardOrBoardInPortOccupancy);
    let num: number;
    let num2: number;
    portIndex = (portIndex % 8) | 0;
    if (portIndex > 3) {
      portIndex = (portIndex - 4) | 0;
      num =
        (((AddressMapping.DistributeNumberOfCardOrBoardInPortAddr +
          (Math.imul(portIndex, AddressMapping.DistributeNumOfCardAndBoardInPortOccupancy) | 0) +
          AddressMapping.DistributePortAddr +
          (Math.imul(cardType | 0, AddressMapping.DistributeNumberOfCardOrBoardInPortOccupancy) |
            0)) |
          0) >>
          16) &
        65535;
      num2 =
        ((((AddressMapping.DistributeNumberOfCardOrBoardInPortAddr +
          AddressMapping.DistributePortAddr) >>>
          0) +
          (Math.imul(portIndex, AddressMapping.DistributeNumOfCardAndBoardInPortOccupancy) | 0) +
          (Math.imul(cardType | 0, AddressMapping.DistributeNumberOfCardOrBoardInPortOccupancy) |
            0)) |
          0) &
        65535;
    } else {
      num =
        (((AddressMapping.DistributeNumberOfCardOrBoardInPortAddr +
          (Math.imul(portIndex, AddressMapping.DistributeNumOfCardAndBoardInPortOccupancy) | 0) +
          (Math.imul(cardType | 0, AddressMapping.DistributeNumberOfCardOrBoardInPortOccupancy) |
            0)) |
          0) >>
          16) &
        65535;
      num2 =
        ((AddressMapping.DistributeNumberOfCardOrBoardInPortAddr +
          (Math.imul(portIndex, AddressMapping.DistributeNumOfCardAndBoardInPortOccupancy) | 0) +
          (Math.imul(cardType | 0, AddressMapping.DistributeNumberOfCardOrBoardInPortOccupancy) |
            0)) |
          0) &
        65535;
    }
    const req = new Request($data, bBroadcast, 'SetDistributeNumberOfCardOrScanBoardInPort');
    req.destination = addr;
    req.deviceType = 3;
    req.port = portAddr;
    req.rcvIndex = distributeAddr;
    req.address = num * 65536 + num2;
    await this.connection.send(req);
  }
  // #24463
  async WriteGroupSwapInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    isEnable: boolean,
    groupSwapInfo: number[] | Buffer,
  ): Promise<void> {
    let num: number = (groupSwapInfo.length + 1) | 0;
    let array: Buffer | null = Buffer.alloc(num);
    if (isEnable) {
      array.writeUInt8(5 & 255, 0);
    } else {
      array.writeUInt8(0 & 255, 0);
    }
    setterPayload.copy(groupSwapInfo, 0, array, 1, groupSwapInfo.length);
    let num2: number = (AddressMapping.GroupSwapInfoAndEnAddr >>> 16) & 65535;
    let num3: number = AddressMapping.GroupSwapInfoAndEnAddr & 65535;
    if (array.length !== num) throw new RangeError('Invalid payload length');
    const req = new Request(array, bBroadcast, 'WriteGroupSwapInfo');
    req.destination = addr;
    req.deviceType = 1 & 255;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num2 * 65536 + num3;
    await this.connection.send(req);
  }
  // #24505
  async ReadGroupSwapInfo_1(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    readLength: number,
  ): Promise<Buffer> {
    const req = new Request(readLength, 'ReadGroupSwapInfo_1');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GroupSwapInfoAndEnAddr;
    return (await this.connection.send(req)).data;
  }
  // #24514
  async WriteMonitorDataSwapInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    isEnable: boolean,
    groupSwapInfo: number[] | Buffer,
  ): Promise<void> {
    let num: number = (groupSwapInfo.length + 4) | 0;
    let array: Buffer | null = Buffer.alloc(num);
    if (isEnable) {
      array.writeUInt8(5 & 255, 0);
      array.writeUInt8(0 & 255, 1);
      array.writeUInt8(0 & 255, 2);
      array.writeUInt8(0 & 255, 3);
    } else {
      array.writeUInt8(0 & 255, 0);
      array.writeUInt8(0 & 255, 1);
      array.writeUInt8(0 & 255, 2);
      array.writeUInt8(0 & 255, 3);
    }
    setterPayload.copy(groupSwapInfo, 0, array, 4, groupSwapInfo.length);
    let num2: number = (AddressMapping.MonitorGroupSwapInfoAndEnAddr >>> 16) & 65535;
    let num3: number = AddressMapping.MonitorGroupSwapInfoAndEnAddr & 65535;
    if (array.length !== num) throw new RangeError('Invalid payload length');
    const req = new Request(array, bBroadcast, 'WriteMonitorDataSwapInfo');
    req.destination = addr;
    req.deviceType = 1 & 255;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = num2 * 65536 + num3;
    await this.connection.send(req);
  }
  // #24562
  async ReadMonitorDataSwapInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    readLength: number,
  ): Promise<Buffer> {
    const req = new Request(readLength, 'ReadMonitorDataSwapInfo');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.MonitorGroupSwapInfoAndEnAddr;
    return (await this.connection.send(req)).data;
  }
  // #24571
  async WriteFirstGroupRegistorGain(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.FirstGroupRegistorGainOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'WriteFirstGroupRegistorGain');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.FirstGroupRegistorGainAddr;
    await this.connection.send(req);
  }
  // #24580
  async WriteSecondGroupRegistorGain(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.SecondGroupRegistorGainOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'WriteSecondGroupRegistorGain');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SecondGroupRegistorGainAddr;
    await this.connection.send(req);
  }
  // #24589
  async WriteThirdGroupRegistorGain(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.ThirdGroupRegistorGainOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'WriteThirdGroupRegistorGain');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ThirdGroupRegistorGainAddr;
    await this.connection.send(req);
  }
  // #24598
  async WriteFourthGroupRegistorGain(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.FourthGroupRegistorGainOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'WriteFourthGroupRegistorGain');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.FourthGroupRegistorGainAddr;
    await this.connection.send(req);
  }
  // #24607
  async WriteFifthGroupRegistorGain(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.FifthGroupRegistorGainOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'WriteFifthGroupRegistorGain');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.FifthGroupRegistorGainAddr;
    await this.connection.send(req);
  }
  // #24616
  async WriteSixthGroupRegistorGain(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.SixthGroupRegistorGainOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'WriteSixthGroupRegistorGain');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SixthGroupRegistorGainAddr;
    await this.connection.send(req);
  }
  // #24625
  async WriteSeventhGroupRegistorGain(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.SeventhGroupRegistorGainOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'WriteSeventhGroupRegistorGain');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SeventhGroupRegistorGainAddr;
    await this.connection.send(req);
  }
  // #24634
  async WriteFirstGroupRegistorRGBGain(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.FirstGroupRegistorRGBGainOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'WriteFirstGroupRegistorRGBGain');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.FirstGroupRegistorGainAddr;
    await this.connection.send(req);
  }
  // #24643
  async WriteSecGroupRegistorRGBGain(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.SecondGroupRegistorRGBGainOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'WriteSecGroupRegistorRGBGain');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.SecondGroupRegistorGainAddr;
    await this.connection.send(req);
  }
  // #24652
  async WriteRotateAngleInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.RotateAngleOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'WriteRotateAngleInfo');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.RotateAngleAddr;
    await this.connection.send(req);
  }
  // #24674
  async ReadRotateAngle(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.RotateAngleOccupancy, 'ReadRotateAngle');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.RotateAngleAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #24683
  async WriteCabinetInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.CabinetOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'WriteCabinetInfo');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.CabinetAddr;
    await this.connection.send(req);
  }
  // #24703
  async ReadCabinetInfo(addr: number, portAddr: number, scanBoardAddr: number): Promise<Buffer> {
    const req = new Request(AddressMapping.CabinetOccupancy, 'ReadCabinetInfo');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.CabinetAddr;
    return (await this.connection.send(req)).data;
  }
  // #24712
  async WriteSaveCabinetInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.FlashCabinetOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'WriteSaveCabinetInfo');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.FlashCabinetAddr;
    await this.connection.send(req);
  }
  // #24721
  async WriteBrightPriorityMode(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.BrightPriorityModeOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'WriteBrightPriorityMode');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.BrightPriorityModeAddr;
    await this.connection.send(req);
  }
  // #24743
  async ReadBrightnessModel(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.BrightnessModelOccupancy, 'ReadBrightnessModel');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.BrightnessModelAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #24763
  async SetBrightnessModel(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    brightnessmodel: number,
  ): Promise<void> {
    const $data = encodeUIntLE(brightnessmodel, AddressMapping.BrightnessModelOccupancy);
    const req = new Request($data, bBroadcast, 'SetBrightnessModel');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.BrightnessModelAddr;
    await this.connection.send(req);
  }
  // #24773
  async ReadStandbyMode(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.StandbyModeOccupancy, 'ReadStandbyMode');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.StandbyModeAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #24802
  async SetStandbyMode(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    standbyMode: StandbyModeEnum,
  ): Promise<void> {
    const req = new Request([standbyMode], bBroadcast, 'SetStandbyMode');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.StandbyModeAddr;
    await this.connection.send(req);
  }
  // #24812
  async ReadScannerFunctionInfo(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(AddressMapping.ScanCardFunctionOccupancy, 'ReadScannerFunctionInfo');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScanCardFunctionAddr;
    return (await this.connection.send(req)).data;
  }
  // #24821
  async WriteLowCoef(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.CoefAddrOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'WriteLowCoef');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.CoefLowAddr;
    await this.connection.send(req);
  }
  // #24830
  async WriteHighCoef(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    if (data.length !== AddressMapping.CoefAddrOccupancy)
      throw new TypeError(`Invalid buffer size: ${data.length}`);
    const req = new Request(data, bBroadcast, 'WriteHighCoef');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.CoefHighAddr;
    await this.connection.send(req);
  }
  // #24839
  async SetXbitGammaMode(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    data: number,
  ): Promise<void> {
    const req = new Request([data], bBroadcast, 'SetXbitGammaMode');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.XbitGammaModeAddr;
    await this.connection.send(req);
  }
  // #24849
  async SetAdditionalFunParam(
    tGScanPostion: {
      PortIndex: number;
      ScanIndex: number;
      SenderIndex: number;
    },
    bBroadcast: boolean,
    data: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(data, bBroadcast, 'SetAdditionalFunParam');
    req.destination = tGScanPostion.SenderIndex;
    req.deviceType = 1;
    req.port = tGScanPostion.PortIndex;
    req.rcvIndex = tGScanPostion.ScanIndex;
    req.address = 33555811;
    await this.connection.send(req);
  }
  // #24858
  async GetAdditionalFunParam(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<Buffer> {
    const req = new Request(3, 'GetAdditionalFunParam');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = 33555811;
    return (await this.connection.send(req)).data;
  }
  // #25096
  async ReadScanerCountOfSenderCard(addr: number): Promise<Buffer> {
    const req = new Request(
      AddressMapping.ScanCardCountOfSenderOccupancy,
      'ReadScanerCountOfSenderCard',
    );
    req.destination = addr;
    req.address = AddressMapping.ReadScanCardCountOfSenderAddr;
    return (await this.connection.send(req)).data;
  }
  // #25106
  async WriteSenderCardToGetScanerCount(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
  ): Promise<void> {
    const req = new Request([1], bBroadcast, 'WriteSenderCardToGetScanerCount');
    req.destination = addr;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScanCardCountOfSenderAddr;
    await this.connection.send(req);
  }
  // #25116
  async ReadOutputScreenPixel(addr: number): Promise<number> {
    const req = new Request(AddressMapping.OutputScreenPixelOccupancy, 'ReadOutputScreenPixel');
    req.destination = addr;
    req.address = AddressMapping.OutputScreenPixelAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  // #25136
  async ReadSenderOutputResolution(addr: number): Promise<Buffer> {
    const req = new Request(AddressMapping.OutputResolutionOccupancy, 'ReadSenderOutputResolution');
    req.destination = addr;
    req.address = 33554432;
    return (await this.connection.send(req)).data;
  }
  // #25156
  async ReadSenderZoom(addr: number): Promise<number> {
    const req = new Request(AddressMapping.SenderZoomAddrOccupancy, 'ReadSenderZoom');
    req.destination = addr;
    req.address = AddressMapping.SenderZoomAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  /** @deprecated Removed from NovaLCT 5.9.4. Retained for compatibility with older devices. */
  // #15
  async ReadResolutionExtend(addr: number): Promise<Buffer> {
    const req = new Request(8, 'ReadResolutionExtend');
    req.destination = addr;
    req.address = AddressMapping.Sender_ResolutionExtendAddr;
    return (await this.connection.send(req)).data;
  }
  /** @deprecated Removed from NovaLCT 5.9.4. Retained for compatibility with older devices. */
  // #22
  async GetLowGrayPull(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.ScannerLowGreyOccupancy, 'GetLowGrayPull');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.ScannerLowGrayAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  /** @deprecated Removed from NovaLCT 5.9.4. Retained for compatibility with older devices. */
  // #29
  async ReadRedBrightness(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.RedBrightnessOccupancy, 'ReadRedBrightness');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.RedBrightnessAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  /** @deprecated Removed from NovaLCT 5.9.4. Retained for compatibility with older devices. */
  // #36
  async ReadGreenBrightness(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
  ): Promise<number> {
    const req = new Request(AddressMapping.GreenBrightnessOccupancy, 'ReadGreenBrightness');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.GreenBrightnessAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  /** @deprecated Removed from NovaLCT 5.9.4. Retained for compatibility with older devices. */
  // #43
  async ReadBlueBrightness(addr: number, portAddr: number, scanBoardAddr: number): Promise<number> {
    const req = new Request(AddressMapping.BlueBrightnessOccupancy, 'ReadBlueBrightness');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = AddressMapping.BlueBrightnessAddr;
    return decodeUIntLE(await this.connection.send(req));
  }
  /** @deprecated Removed from NovaLCT 5.9.4. Retained for compatibility with older devices. */
  // #50
  async SendFunctionToHW(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    funParas: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(funParas, bBroadcast, 'SendFunctionToHW');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = 33554940;
    await this.connection.send(req);
  }
  /** @deprecated Removed from NovaLCT 5.9.4. Retained for compatibility with older devices. */
  // #58
  async SaveFunctionToHW(
    addr: number,
    portAddr: number,
    scanBoardAddr: number,
    bBroadcast: boolean,
    saveToHW: number[] | Buffer,
  ): Promise<void> {
    const req = new Request(saveToHW, bBroadcast, 'SaveFunctionToHW');
    req.destination = addr;
    req.deviceType = 1;
    req.port = portAddr;
    req.rcvIndex = scanBoardAddr;
    req.address = 16777233;
    await this.connection.send(req);
  }
}
