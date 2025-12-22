import { ArrowLeft, Bell, Menu, Mic, Search, Upload, User } from "lucide-react";
import Logo from "../assets/Logo.png";
import { Button } from "../components/Button";
import { useState } from "react";
import { useSidebarContext } from "../contexts/SidebarContext";

export function PageHeader() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Form submitted");
  };

  const [showFullWidthSearch, setShowFullWidthSearch] = useState(false);

  // Use 'Sidebar' context
  // const { toggle } = useSidebarContext();

  return (
    <div className="flex gap-10 lg:20 justify-between pt-2 mb-6 mx-4">
      <PageHeaderFirstSection hidden={showFullWidthSearch} />
      <form
        onSubmit={handleSubmit}
        className={`gap-4 grow justify-center ${
          showFullWidthSearch ? "flex" : "hidden md:flex"
        }`}
      >
        {showFullWidthSearch && (
          <Button
            onClick={() => setShowFullWidthSearch(false)}
            type="button"
            size="icon"
            option="ghost"
            className="shrink-0"
          >
            <ArrowLeft />
          </Button>
        )}

        <div className="flex grow max-w-[600px] ">
          <input
            type="search"
            placeholder="Search"
            className="rounded-l-full border border-secondary-border shadow-inner shadow-secondary py-1 px-4 text-lg w-full focus:border-blue-500 outline-none"
          ></input>
          <Button
            type="submit"
            className="rounded-r-full border border-secondary-border border-l-0 shrink-0"
          >
            <Search />
          </Button>
        </div>
        <Button type="button" size="icon" className="shrink-0">
          <Mic />
        </Button>
      </form>

      <div
        className={`shrink-0 md:gap-2 ${
          showFullWidthSearch ? "hidden" : "flex"
        }`}
      >
        <Button
          onClick={() => setShowFullWidthSearch(true)}
          size="icon"
          option="ghost"
          className="md:hidden"
        >
          <Search />
        </Button>
        <Button type="submit" size="icon" option="ghost" className="md:hidden">
          <Mic />
        </Button>
        <Button size="icon" option="ghost">
          <Upload />
        </Button>
        <Button size="icon" option="ghost">
          <Bell />
        </Button>
        <Button size="icon" option="ghost">
          <User />
        </Button>
      </div>
    </div>
  );
}

type PageHeaderFirstSectionProps = {
  hidden?: boolean;
};

export function PageHeaderFirstSection({
  hidden = false,
}: PageHeaderFirstSectionProps) {
  const { toggle } = useSidebarContext();

  return (
    <div
      className={`gap-4 items-center shrink-0 ${hidden ? "hidden" : "flex"}`}
    >
      <Button onClick={toggle} type="button">
        <Menu />
      </Button>
      <a
        onClick={(e) => {
          e.preventDefault();
        }}
        href=""
      >
        <img src={Logo} className="h-6"></img>
      </a>
    </div>
  );
}
