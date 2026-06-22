import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
    const [data, setData] = useState({});

    useEffect(() => {
        let isIgnored = false;

        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
            .then((res) => res.json())
            .then((res) => {
                if (!isIgnored) setData(res[currency]);
            })
            .catch((error) => console.error("Fetching failed:", error));

        return () => {
            isIgnored = true; // Cleanup to prevent race conditions
        };
    }, [currency]);

    return data;
}

export default useCurrencyInfo;