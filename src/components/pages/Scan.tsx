import { $api } from "../../http/api";
import Loader from "../Loader/Loader";
import ScannerInput from "../ui/ScannerInput/ScannerInput";
import { useState } from "react";

export default function Scan() {
    const [loading, setLoading] = useState(false);

    const handleScan = async(value: string) => {
        // if(!value) return
        // setLoading(true)
        // try {
        //     const res = await $api.post('/scan', {
        //         ttn:value
        //     })
        //     if(res.statusText!=="OK") console.log(res);
        //     setLoading(false)
        // } catch (error) {
        //     console.log(error);
        // }
        alert(value);
    };

    return (
        <div className="mt-6">
            {loading ? <Loader /> : <ScannerInput onScan={handleScan} />}
        </div>
    );
}
