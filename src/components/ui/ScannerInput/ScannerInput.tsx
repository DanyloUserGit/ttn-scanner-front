import { useEffect, useRef, useState } from "react";

interface ScannerInputProps {
    onScan: (value: string) => void;
}

export default function ScannerInput({ onScan }: ScannerInputProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [value, setValue] = useState("");

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            const scanned = value.trim();
            if (scanned.length > 0) {
                onScan(scanned);
                setValue("");
            }
        }
    };

    return (
        <div className="w-full max-w-md mx-auto ">
            <label
                htmlFor="scanner-input"
                className="block text-md font-medium text-dark mb-2"
            >
                Відсканувати ТТН
            </label>

            <input
                id="scanner-input"
                ref={inputRef}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-full px-3 py-2 border border-neutral rounded-md
                   focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                placeholder="Скануйте або введіть ТТН…"
                autoComplete="off"
            />

        </div>
    );
}
