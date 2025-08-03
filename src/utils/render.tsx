import * as FaIcons from "react-icons/fa";
import React from "react";

export const renderIcon = (iconName?: string) => {
  const IconComponent =
    iconName && FaIcons[iconName as keyof typeof FaIcons]
      ? FaIcons[iconName as keyof typeof FaIcons]
      : FaIcons.FaRegCircle;

  return <IconComponent className="text-sm mr-2" />;
};