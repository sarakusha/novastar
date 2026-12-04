import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
import { DVIEncryptTypeEnum } from '../DVIEncryptType';
import * as setterPayload from '../../lib/common/setterPayload';
declare module '@novastar/codec' {
  interface API {
    SetSender_EncryptAllInfo(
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
    ): Promise<void>;
    trySetSender_EncryptAllInfo(
      addr: number,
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
    ): Promise<ErrorType | null>;
  }
}
export default function createSetSender_EncryptAllInfo<Broadcast extends boolean>(
  addr: number,
  bBroadcast: Broadcast,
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
): Request<Broadcast> {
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
    (AddressMapping.Sender_EncryptKeyRegionOccupancy / AddressMapping.Sender_EncryptKeyRegionNum) |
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
    ((AddressMapping.Sender_EncryptPasswordAddr - AddressMapping.Sender_EncryptAllInfoAddr) >>> 0) |
    0;
  setterPayload.copy(password, 0, data, num, AddressMapping.Sender_EncryptPasswordOccupancy);
  let bytes: Buffer | null;
  bytes = setterPayload.patchInteger(AddressMapping.Sender_DVIWidthOccupancy, dviWidth);
  num = ((AddressMapping.Sender_DVIWidthAddr - AddressMapping.Sender_EncryptAllInfoAddr) >>> 0) | 0;
  setterPayload.copy(bytes, 0, data, num, AddressMapping.Sender_DVIWidthOccupancy);
  bytes = setterPayload.patchInteger(AddressMapping.Sender_DVIHeightOccupancy, dviHeight);
  num =
    ((AddressMapping.Sender_DVIHeightAddr - AddressMapping.Sender_EncryptAllInfoAddr) >>> 0) | 0;
  setterPayload.copy(bytes, 0, data, num, AddressMapping.Sender_DVIHeightOccupancy);
  bytes = setterPayload.patchInteger(AddressMapping.Sender_DVIRowsOccupancy, dviRows);
  num = ((AddressMapping.Sender_DVIRowsAddr - AddressMapping.Sender_EncryptAllInfoAddr) >>> 0) | 0;
  setterPayload.copy(bytes, 0, data, num, AddressMapping.Sender_DVIRowsOccupancy);
  bytes = setterPayload.patchInteger(AddressMapping.Sender_DVIColsOccupancy, dviCols);
  num = ((AddressMapping.Sender_DVIColsAddr - AddressMapping.Sender_EncryptAllInfoAddr) >>> 0) | 0;
  setterPayload.copy(bytes, 0, data, num, AddressMapping.Sender_DVIColsOccupancy);
  let num3: number = (AddressMapping.Sender_EncryptAllInfoAddr >>> 16) & 65535;
  let num4: number = AddressMapping.Sender_EncryptAllInfoAddr & 65535;
  if (data.length !== AddressMapping.Sender_EncryptAllInfoOccupancy)
    throw new RangeError('Invalid payload length');
  const req = new Request(data, bBroadcast, 'SetSender_EncryptAllInfo');
  req.destination = addr;
  req.address = num3 * 65536 + num4;
  return req;
}
Session.prototype.SetSender_EncryptAllInfo = async function SetSender_EncryptAllInfo(
  this: Session,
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
  const req = createSetSender_EncryptAllInfo(
    addr,
    bBroadcast,
    encryptType,
    keyLength,
    key,
    region1,
    region2,
    region3,
    region4,
    password,
    dviWidth,
    dviHeight,
    dviRows,
    dviCols,
  );
  await this.connection.send(req);
};
Session.prototype.trySetSender_EncryptAllInfo = async function trySetSender_EncryptAllInfo(
  this: Session,
  addr: number,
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
): Promise<ErrorType | null> {
  const req = createSetSender_EncryptAllInfo(
    addr,
    false,
    encryptType,
    keyLength,
    key,
    region1,
    region2,
    region3,
    region4,
    password,
    dviWidth,
    dviHeight,
    dviRows,
    dviCols,
  );
  return (await this.connection.trySend(req))?.ack ?? null;
};
