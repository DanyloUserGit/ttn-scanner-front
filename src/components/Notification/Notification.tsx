export default function Notification({
    not,
    isError = false,
}: {
    not: string;
    isError?: boolean;
}) {
    return (
        <div
            className={`
                fixed top-4 right-4
                flex min-w-[20%] items-center
                px-4 py-3
                rounded-lg
                bg-neutral
                shadow-md
                text-sm
            `}
            style={{
                border: isError ? '2px solid #ff4d4f' : '2px solid #52c41a',
                color: isError ? '#ff4d4f' : '#52c41a',
            }}
        >
            <span>{not}</span>
        </div>
    );
}
