import { ErrorType, Request, Session } from '@novastar/codec';
import AddressMapping from '../AddressMapping';
declare module '@novastar/codec' {
  interface API {
    SetSender_EncryptKeyRegion(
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
    ): Promise<void>;
    trySetSender_EncryptKeyRegion(
      addr: number,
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
    ): Promise<ErrorType | null>;
  }
}
export default function createSetSender_EncryptKeyRegion<Broadcast extends boolean>(
  addr: number,
  bBroadcast: Broadcast,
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
): Request<Broadcast> {
  let data: Buffer | null = Buffer.alloc(AddressMapping.Sender_EncryptKeyRegionOccupancy);
  let num: number =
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
  return req;
}
Session.prototype.SetSender_EncryptKeyRegion = async function SetSender_EncryptKeyRegion(
  this: Session,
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
  const req = createSetSender_EncryptKeyRegion(
    addr,
    bBroadcast,
    region1,
    region2,
    region3,
    region4,
  );
  await this.connection.send(req);
};
Session.prototype.trySetSender_EncryptKeyRegion = async function trySetSender_EncryptKeyRegion(
  this: Session,
  addr: number,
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
): Promise<ErrorType | null> {
  const req = createSetSender_EncryptKeyRegion(addr, false, region1, region2, region3, region4);
  return (await this.connection.trySend(req))?.ack ?? null;
};
