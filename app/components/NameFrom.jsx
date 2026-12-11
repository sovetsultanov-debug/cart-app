"use client";

import { useState } from "react";

export default function NameForm() {
  const [name, setName] = useState(""); 

    return (    
        <div>
            <input value={name}
            onChange={(e) => setName(e.target.value)} />
            <p>Hello, {name || "strenger"}!</p>
        </div>
    );

}