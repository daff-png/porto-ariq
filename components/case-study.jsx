"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

export default function CaseStudy({ id, summary, gallery, children }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="project">
      <div className="project-top">
        <div>
          {summary}
          <button
            type="button"
            className="button"
            aria-expanded={open}
            aria-controls={id}
            onClick={() => setOpen(!open)}
          >
            {open ? (
              <>
                Close case study <Minus size={16} />
              </>
            ) : (
              <>
                Read case study <Plus size={16} />
              </>
            )}
          </button>
        </div>
      </div>
      {gallery}
      <div id={id} className="case" hidden={!open}>
        {children}
      </div>
    </article>
  );
}
