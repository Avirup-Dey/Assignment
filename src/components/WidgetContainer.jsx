import React from "react";
import GalleryWidget from "./GalleryWidget"
import ProfileWidget from "./ProfileWidget";

function WidgetContainer() {
  return (
    <div className="flex flex-col gap-6">
      <div className="bg-gray-800 p-4 rounded-2xl shadow-lg">
        <ProfileWidget />
      </div>
      <div className="bg-gray-800 p-4 rounded-2xl shadow-lg">
        <GalleryWidget/>
      </div>
    </div>
  );
}

export default WidgetContainer;
