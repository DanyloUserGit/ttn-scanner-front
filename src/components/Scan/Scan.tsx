import dayjs from "dayjs";
import type { ScanI } from "../../types";

export default function Scan({ scan }: { scan: ScanI }) {
  const date = dayjs(scan.createdAt).format("DD.MM.YYYY HH:mm");

  return (
    <tr>
      <td className="border-2 border-gray p-2">{scan.id}</td>
      <td className="border-2 border-gray p-2">{scan.ttn}</td>
      <td className="border-2 border-gray p-2">{date}</td>
      <td className="border-2 border-gray p-2">{scan.orderId ?? "-"}</td>
      <td className="border-2 border-gray p-2">{scan.statusTTN ? "так" : "ні"}</td>
    </tr>
  );
}
