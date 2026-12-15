import React, { Component } from "react";
import CurrenciesList from "../containers/CurrenciesList";
import CurrencyConverter from "../containers/CurrencyConverter";
import DigitalRubleCabinet from "./DigitalRubleCabinet";

const SECTION_CONVERTER = "converter";
const SECTION_DIGITAL_RUBLE = "digitalRuble";

class App extends Component {
  state = { section: SECTION_CONVERTER };

  componentDidMount() {
    this.props.fetchCurrencies();
    this.props.fetchDefaultCurrency();
  }

  renderTab(section, title) {
    const active = this.state.section === section;
    return (
      <button
        type="button"
        className={active ? "App-tab App-tab--active" : "App-tab"}
        onClick={() => this.setState({ section })}
      >
        {title}
      </button>
    );
  }

  renderConverter() {
    const { defaultCurrency, currencies } = this.props;

    if (!defaultCurrency || !currencies.length) {
      return <div>Loading...</div>;
    }
    return (
      <div>
        <CurrencyConverter />
        <CurrenciesList />
      </div>
    );
  }

  render() {
    const { section } = this.state;

    return (
      <div className="App">
        <nav className="App-nav">
          {this.renderTab(SECTION_CONVERTER, "Конвертер валют")}
          {this.renderTab(SECTION_DIGITAL_RUBLE, "Цифровой рубль")}
        </nav>
        {section === SECTION_DIGITAL_RUBLE ? (
          <DigitalRubleCabinet />
        ) : (
          this.renderConverter()
        )}
      </div>
    );
  }
}

export default App;
