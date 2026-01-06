import { useEffect, useState } from "react"
import type { ScanI } from "../../types"
import { $api } from "../../http/api"
import { useNotification } from "../../hooks/Notification";
import Scan from "../Scan/Scan";
import Loader from "../Loader/Loader";
import ScanPagination from "../Scan/ScanPagination";


export default function Orders() {
    const [loading, setLoading] = useState(false);
    const notify = useNotification();
    const [orders, setOrders] = useState<Array<ScanI>>([])
    const [currenstPage, setCurrenstPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);


    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const res = await $api.get(`/scan/page/${currenstPage}`)
                setOrders(res.data.data)
                setTotalPages(res.data.totalPages)
            } catch (error) {
                notify("error",`${(error as any).response?.data?.message}`, true);
            }

        }
        fetchData()
        setLoading(false);
    }, [currenstPage])
    return (
        <div className="mt-6 relative">
            <table className="border-collapse border-2 border-black w-full text-center">
                <tr className="bg-gray-200">
                    <th className="border-2 border-black p-2">№</th>
                    <th className="border-2 border-black p-2">TTN</th>
                    <th className="border-2 border-black p-2">Дата сканування</th>
                    <th className="border-2 border-black p-2">Id заявки</th>
                    <th className="border-2 border-black p-2">Повернення</th>
                </tr>

                {orders.map((scan) => (
                    <Scan key={scan.ttn} scan={scan} />
                ))}
            </table>
            {totalPages > 1 && <ScanPagination currentPage={currenstPage} totalPages={totalPages} onPageChange={setCurrenstPage} />}


            {loading && (
                <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
                    <Loader />
                </div>
            )}
        </div>
    )
}