export default function CuidadoItem({ icon, title, description, items }) {
    return (
        <fieldset className="max-w-xl w-full flex flex-col gap-2 border-3 border-ube rounded-lg p-4 ">
            <legend className="px-2 mx-auto">
                <div className="flex items-center justify-center border-3  text-ube p-4 rounded-full mr-auto">
                    {icon}
                </div>
            </legend>
            <p>
                <strong>{title}:</strong> {description}
            </p>
            <ul className="list-disc mx-2">
                {items.map((item, index) => (
                    <li
                        className="ml-4 my-1.25 leading-5"
                        key={index}
                    >
                        {item}
                    </li>
                ))}
            </ul>
        </fieldset>
    );
}
