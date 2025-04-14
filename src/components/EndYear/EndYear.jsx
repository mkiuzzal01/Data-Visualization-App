import React, { useEffect, useRef } from "react";
import * as d3 from "d3";
import PropTypes from "prop-types";

const EndYearChart = ({ endYear }) => {
  const svgRef = useRef();
  const tooltipRef = useRef();

  useEffect(() => {
    if (!Array.isArray(endYear)) {
      console.error("endYear is not an array");
      return;
    }

  }, [endYear]);
  return <div></div>;
};

export default EndYearChart;