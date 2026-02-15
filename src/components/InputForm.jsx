export const InputForm = () => {
    const handleFormSubmit = (e) => {
        
    }


  return (
    <>
      <form className="main-form">
        <input
          type="text"
          className="form-input"
          placeholder="place the url to shorten"
        />
        <button className="form-button">Shorten</button>
      </form>
    </>
  );
};
