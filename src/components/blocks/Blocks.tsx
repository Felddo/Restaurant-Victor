import { Block } from "./Block";
import type { TDISH } from "../../types/types";
import { useEffect, useState } from "react";


export const Blocks = () => {
  const [menu, setMenu] = useState<TDISH[]>([]);

  useEffect(() => {
    fetch("/api/dishes")
      .then(res => res.json())
      .then(setMenu)
      .catch(console.error);
  }, []);

  return (
    <section 
      className=""
    >
      <ul className="grid grid-cols-2 lg:grid-cols-3 gap-6 lg:min-h-[500px]">
          {menu.map((item) => (
            <Block id={item.id} dish={item.dish} description={item.description} price={item.price} image={item.image}/>
        ))}
      </ul>
    </section>
  );
};

