import { Bell, Menu, Mic, Search, Upload, User } from "lucide-react";
import Logo from "../assets/Logo.png";
import { Button } from "../components/Button";

export function PageHeader() {
  return (
    <div className="flex gap-10 lg:20 justify-between pt-2 mb-6 mx-4">
      <div className="flex gap-4 items-center shrink-0">
        <Button>
          <Menu />
        </Button>
        <a href="">
          <img src={Logo} className="h-6"></img>
        </a>
      </div>

      <form className="flex gap-4 grow justify-center">
        <div className="flex grow max-w-[600px]">
          <input
            type="search"
            placeholder="Search"
            className="rounded-l-full border border-secondary-border shadow-inner shadow-secondary py-1 px-4 text-lg w-full focus:border-blue-500 outline-none"
          ></input>
          <Button className="rounded-r-full">
            <Search />
          </Button>
        </div>
        <Button type="submit" size="icon" className="shrink-0">
          <Mic />
        </Button>
      </form>

      <div className="flex shrink-0 md:gap-2">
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
