export default function DoNotBleach(props) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            {...props}
        >
            <path d="M 12 2.75 L 23.25 21.25 H 0.75 L 12 2.75 Z" />
            <line
                x1="9"
                y1="12.75"
                x2="15"
                y2="18.75"
            />
            <line
                x1="15"
                y1="12.75"
                x2="9"
                y2="18.75"
            />
        </svg>
    );
}
