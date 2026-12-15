// containers, components
import App from "../../containers/App";

describe("render all app", () => {
  let wrapper;

  beforeAll(() => {
    mockAPICalls();

    wrapper = mount(
      <Provider store={store}>
        <App />
      </Provider>
    );
  });

  test("component is render", () => {
    expect(wrapper.find(".App").length).toBe(1);
  });

  test("CurrencyConverter subcomponent is render", () => {
    wrapper.update();
    expect(wrapper.find(".CurrencyConverter").length).toBe(1);
  });
});

describe("snapshot-test App component", () => {
  test("Renders correct properties", () => {
    shallowExpect(
      <Provider store={store}>
        <App />
      </Provider>
    ).toMatchSnapshot();
  });
});

describe("digital ruble section", () => {
  test("opens the cabinet in an iframe on tab click", () => {
    mockAPICalls();
    const wrapper = mount(
      <Provider store={store}>
        <App />
      </Provider>
    );

    expect(wrapper.find("iframe.DigitalRubleCabinet").length).toBe(0);

    wrapper
      .find("button.App-tab")
      .at(1)
      .simulate("click");

    const frame = wrapper.find("iframe.DigitalRubleCabinet");
    expect(frame.length).toBe(1);
    expect(frame.prop("src")).toMatch(/\/digital-ruble\/index\.html$/);
    expect(wrapper.find(".CurrencyConverter").length).toBe(0);

    wrapper
      .find("button.App-tab")
      .at(0)
      .simulate("click");
    expect(wrapper.find("iframe.DigitalRubleCabinet").length).toBe(0);
  });
});
