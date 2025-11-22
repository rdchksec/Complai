import { useLocalStorage } from "usehooks-ts";

const COUNTRY_STORAGE_KEY = "complai_country";

export const useCountrySelection = () =>
	useLocalStorage<string>(COUNTRY_STORAGE_KEY, "");
