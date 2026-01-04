import { useEffect, useState } from 'react';
import { useProduct } from './../Store/GetProduct';
import useLanguageStore from '../Store/GetLanguages';
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger, } from "@/components/ui/dropdown-menu"
const Languages = ({ setDir, setSelectedLang, selectedLang }) => {
    const [open, setOpen] = useState(false);
    const { fetchLanguages, languages } = useLanguageStore();

    const { fetchProducts } = useProduct();

    useEffect(() => {
        fetchLanguages()
    }, []);

    const handleSelectLang = (lang) => {
        setSelectedLang(lang);
        setOpen(false);

        fetchProducts(lang.locale);

        if (lang.locale === "ar" || lang.locale === "ur") {
            setDir("rtl");
        } else {
            setDir("ltr");
        }
        const params = new URLSearchParams(window.location.search);
        params.set("lang", lang.locale);
        window.history.replaceState(null, "", `?${params.toString()}`);
    }

    return (
        <DropdownMenu open={open} onOpenChange={setOpen}>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" className="capitalize !px-3 !py-1.5 text-sm">
                    {selectedLang
                        ? `${selectedLang.name} (${selectedLang.locale})`
                        : "Language"}
                </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent className="w-40 !p-2">
                {languages.map(lang => (
                    <div
                        key={lang.locale}
                        className={`cursor-pointer !p-1 border hover:bg-gray-100`}
                        onClick={() => handleSelectLang(lang)}
                    >
                        <div className="flex justify-between !p-0.5">
                            <span>{lang.locale}</span>
                            <span>{lang.name}</span>
                        </div>
                    </div>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
export default Languages;
