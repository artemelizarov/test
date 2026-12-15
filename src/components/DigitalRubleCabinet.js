import React, { Component } from "react";
import { CABINET_URL, setCabinetSession } from "../common/digitalRuble";

class DigitalRubleCabinet extends Component {
  constructor(props) {
    super(props);
    setCabinetSession(props.session);
  }

  render() {
    return (
      <iframe
        className="DigitalRubleCabinet"
        title="Цифровой рубль"
        src={CABINET_URL}
      />
    );
  }
}

export default DigitalRubleCabinet;
