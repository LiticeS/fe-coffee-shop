import Link from "next/link";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import Image from "next/image";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-[var(--header)]">
      <div className="flex h-[110px] items-center justify-between px-4 max-w-7xl mx-auto">

        {/* Центр: навигация (скрыта на мобилках) */}
        <nav className="hidden px-8 md:flex items-center gap-6 text-sm font-cormorant-sc ">
          <Link href="/products" className="hover:text-foreground/80 transition-colors">
            Каталог товаров
          </Link>
          <Link href="/about" className="hover:text-foreground/80 transition-colors">
            О нас
          </Link>
          <Link href="/contact" className="hover:text-foreground/80 transition-colors">
            Контакты
          </Link>
        </nav>

        {/* Левая часть: логотип */}
        <Link href="/" className="flex no-drag items-center gap-2 text-lg">
          {/* Иконка из lucide-react (опционально) */}
          <Image
            className="no-drag"
            src={"/main-logo.svg"}
            alt={"logo small"}
            width={110}
            height={110}
          />
        </Link>

        {/* Правая часть: действия */}
        <div className="hidden px-8 md:flex font-cormorant-sc items-center gap-3">
          <Button variant="outline" size="sm">
            Войти
          </Button>
          <Button size="sm">Регистрация</Button>
        </div>

        {/* Бургер-меню (мобилки) */}
        <Sheet>
          <SheetTrigger className="md:hidden inline-flex items-center justify-center p-2 rounded-md hover:bg-accent transition-colors">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Меню</span>
          </SheetTrigger>
          <SheetContent side="right" className="flex flex-col gap-6 pt-12">
            <nav className="flex flex-col gap-4 text-lg">
            <Link href="/products">Продукты</Link>
            <Link href="/about">О нас</Link>
            <Link href="/contact">Контакты</Link>
            </nav>
            <div className="flex flex-col gap-3 mt-auto">
            <Button variant="outline" className="w-full">Войти</Button>
            <Button className="w-full">Регистрация</Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}