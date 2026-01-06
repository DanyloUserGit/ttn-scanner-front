import { useState } from "react";
import { useNotification } from "../../hooks/Notification";
import { $api } from "../../http/api";
import Loader from "../Loader/Loader";
import ScannerInput from "../ui/ScannerInput/ScannerInput";

export default function ScanPovernenna() {
    const [loading, setLoading] = useState(false);
    const notify = useNotification();
    const handleScan = async (value: string) => {
        if (!value) return;

        setLoading(true);
        try {
            await $api.post('/scan/povernenna', { ttn: value });
            notify('success', 'Відскановано успішно');
        } catch (error) {
            if ((error as any).response?.data?.message === "ТТН вже у системі") {
                notify('process', `${(error as any).response?.data?.message}`, true);
            } else {
                notify('error', `${(error as any).response?.data?.message}`, true);
            }
        } finally {
            setLoading(false);
        }
    };


    return (
        <div className="mt-6 relative">
            <ScannerInput onScan={handleScan} />

            {loading && (
                <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
                    <Loader />
                </div>
            )}
        </div>
    );
}
