// Prints error messages for API fetch states
import useWeather from "../hooks/useWeather";

const ErrorMessage = () => {
  const { error } = useWeather();

  return (
    <div className="alert alert-error mt-4! mb-4!">
      <span className="mr-3!">✕</span>
      <span>Error! {error}</span>
    </div>
  );
};

export default ErrorMessage;
