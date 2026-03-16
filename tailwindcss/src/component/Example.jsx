import React from "react";
import { BrowserRouter,Link , Route, Routes } from "react-router-dom";
import Grid2 from "./Grid2";
function Example({detail, field}) {
  return (
    <div>
      <BrowserRouter>
      <Link to="/">about</Link>
      <Link to="/about">about</Link>
        <Routes>
          <Route path="/" element={<Grid2/>}></Route>
          <Route path="/about" element={<h4>This is about page</h4>}></Route>
        </Routes>
      </BrowserRouter>
      <h3>Name:{detail.name || "Enter name"}</h3>
    </div>
  );
}

export default Example;
