'use client'

import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from '@headlessui/react'
import { CheckIcon, ChevronDownIcon } from '@heroicons/react/20/solid'
import clsx from 'clsx'
import { useState, useEffect } from 'react'
import { usePathname, useRouter } from '@/src/i18n/navigation'
import { useLocale } from 'next-intl'

const languages = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
]

export default function LanguageSelector() {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()

  const [selected, setSelected] = useState(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const current = languages.find(lang => lang.code === locale)
    setSelected(current || languages[0])
    setMounted(true)
  }, [locale])

  const handleLanguageChange = (language) => {
    setSelected(language)
    router.replace(pathname, { locale: language.code })
  }

  if (!mounted) return null

  return (
    <div className="relative">
      <Listbox value={selected} onChange={handleLanguageChange}>
        <ListboxButton
          className={clsx(
            "group relative flex items-center gap-2 rounded-xl",
            "bg-gray-900/80 backdrop-blur",
            "border border-gray-700",
            "px-3 py-2 text-sm text-white",
            "hover:bg-gray-800 hover:border-gray-600",
            "transition-all duration-200",
            "focus:outline-none focus:ring-2 focus:ring-blue-500"
          )}
        >
          <span className="text-lg">{selected?.flag}</span>

          <span className="hidden sm:block font-medium">
            {selected?.code.toUpperCase()}
          </span>

          <ChevronDownIcon
            className="size-4 text-gray-400 transition-transform duration-200 group-data-open:rotate-180"
          />
        </ListboxButton>

        <ListboxOptions
          anchor="bottom end"
          transition
          className={clsx(
            "w-44 mt-2 rounded-xl",
            "border border-gray-700",
            "bg-gray-900/95 backdrop-blur-xl",
            "shadow-2xl shadow-black/40",
            "p-1",
            "transition duration-150 ease-out",
            "data-leave:data-closed:opacity-0 data-leave:data-closed:scale-95"
          )}
        >
          {languages.map((language) => (
            <ListboxOption
              key={language.code}
              value={language}
              className={clsx(
                "group flex cursor-pointer items-center gap-3",
                "rounded-lg px-3 py-2",
                "transition-all duration-150",
                "data-focus:bg-blue-600 data-focus:text-white"
              )}
            >
              <CheckIcon className="invisible size-4 text-white group-data-selected:visible" />

              <span className="text-lg">{language.flag}</span>

              <div className="flex flex-col flex-1">
                <span className="text-sm font-medium">
                  {language.name}
                </span>

                <span className="text-xs text-gray-400 group-data-focus:text-blue-100">
                  {language.code.toUpperCase()}
                </span>
              </div>
            </ListboxOption>
          ))}
        </ListboxOptions>
      </Listbox>
    </div>
  )
}