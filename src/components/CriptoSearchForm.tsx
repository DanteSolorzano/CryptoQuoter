import { currencies } from "../data";

export default function CriptoSearchForm() {
  return (
    <form 
    className="form">
      <div className="field">
        <label htmlFor="currency">Currency:</label>
        <select name="currency" id="currency">
          <option value="">-- Select --</option>
          {currencies.map( currency => (
            <option value={currency.code} key={currency.code}>{currency.name}</option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="currency">CryptoCurrency:</label>
        <select name="cryptoCurrency" id="cryptoCurrency">
        <option value="">-- Select --</option>
        
        </select>
      </div>

      <input type="submit" value="Quote" />
    </form>
  );
}
