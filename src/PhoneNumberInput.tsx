import { ReactElement, useEffect, useMemo, useRef, useState } from "react";
import { Style, mergeNativeStyles } from "@mendix/pluggable-widgets-tools";
import { AsYouType, parsePhoneNumberFromString, CountryCode } from "libphonenumber-js";
import { COUNTRIES, Country } from "./components/countries";
import { CountryPicker } from "./components/CountryPicker";
import { PhoneNumberInputComponent } from "./components/PhoneNumberInputComponent";
import { PhoneNumberInputProps } from "../typings/PhoneNumberInputProps";

function formatWithMask(digits: string, mask: string): string {
    let formatted = "";
    let digitIndex = 0;
    for (const char of mask) {
        if (digitIndex >= digits.length) {
            break;
        }
        if (char === "#" || char === "9") {
            formatted += digits[digitIndex];
            digitIndex++;
        } else {
            formatted += char;
        }
    }
    return formatted;
}

export interface CustomStyle extends Style {
    [key: string]: any;
    container?: any;
    label?: any;
    inputRow?: any;
    inputRowDisabled?: any;
    inputRowFocused?: any;
    inputRowValid?: any;
    inputRowInvalid?: any;
    flagButton?: any;
    flagButtonDisabled?: any;
    flagText?: any;
    countryCodeText?: any;
    chevronText?: any;
    divider?: any;
    textInput?: any;
    textInputDisabled?: any;
    errorText?: any;
    modalOverlay?: any;
    modalContainer?: any;
    bottomSheetContainer?: any;
    modalHeader?: any;
    modalTitle?: any;
    closeButton?: any;
    closeButtonText?: any;
    searchContainer?: any;
    searchInput?: any;
    listContainer?: any;
    countryItem?: any;
    countryItemText?: any;
    countryItemName?: any;
    countryItemCode?: any;
    countryItemFlag?: any;
    selectedCountryItem?: any;
}

const defaultStyle: CustomStyle = {
    // Outer Container
    container: {
        width: "100%",
        marginVertical: 8
    },
    label: {
        fontSize: 14,
        color: "#3E3E3E",
        marginBottom: 6
    },
    // Row layout for input
    inputRow: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1.5,
        borderColor: "#E6E6E6",
        borderRadius: 10,
        backgroundColor: "#FFFFFF",
        height: 52,
        paddingHorizontal: 12,
        textAlign: "left"
    },
    inputRowDisabled: {
        backgroundColor: "#F2F2F2",
        borderColor: "#CCCCCC"
    },
    inputRowFocused: {
        borderColor: "#B3B3B3"
    },
    inputRowValid: {
        borderColor: "#48BB78"
    },
    inputRowInvalid: {
        borderColor: "#F56565"
    },
    // Flag dropdown button
    flagButton: {
        flexDirection: "row",
        alignItems: "center",
        paddingRight: 8,
        height: "100%"
    },
    flagButtonDisabled: {
        opacity: 0.8
    },
    flagText: {
        fontSize: 20,
        marginRight: 6
    },
    countryCodeText: {
        fontSize: 14,
        color: "#000000",
        marginRight: 4
    },
    chevronText: {
        fontSize: 10,
        color: "#718096",
        marginLeft: 2
    },
    divider: {
        width: 1.5,
        height: "50%",
        backgroundColor: "#E2E8F0",
        marginHorizontal: 8
    },
    // TextInput
    textInput: {
        flex: 1,
        height: "100%",
        fontSize: 16,
        color: "#000000",
        paddingVertical: 0,
        paddingLeft: 4,
        textAlign: "left"
    },
    textInputDisabled: {
        color: "#718096"
    },
    errorText: {
        fontSize: 12,
        color: "#E53E3E",
        marginTop: 6,
    },
    // Picker Overlay / Backdrop
    modalOverlay: {
        backgroundColor: "rgba(0, 0, 0, 0.4)"
    },
    // Bottom Sheet layout
    bottomSheetContainer: {
        backgroundColor: "#FFFFFF",
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: -3 },
        shadowOpacity: 0.1,
        shadowRadius: 5
    },
    // Modal popup layout
    modalContainer: {
        backgroundColor: "#FFFFFF",
        borderRadius: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 5
    },
    modalHeader: {
        borderBottomWidth: 1,
        borderBottomColor: "#F0F0F0"
    },
    modalTitle: {
        fontSize: 18,
        color: "#333333"
    },
    closeButtonText: {
        color: "#666666"
    },
    searchContainer: {
        backgroundColor: "#F5F5F5",
        borderRadius: 10
    },
    searchInput: {
        color: "#333333"
    },
    countryItem: {
        borderBottomWidth: 1,
        borderBottomColor: "#F9F9F9"
    },
    selectedCountryItem: {
        backgroundColor: "#F0F4FF"
    },
    countryItemName: {
        color: "#333333"
    },
    countryItemCode: {
        color: "#666666"
    }
};

export function PhoneNumberInput({
    phoneNumber,
    countryCode,
    isoCode,
    isValid,
    defaultCountry,
    preferredCountries,
    excludedCountries,
    placeholder,
    autoFormat,
    flagClickable,
    showFlag,
    showDialCode,
    showDivider,
    numberFormat,
    lockDialCode,
    customMask,
    minLength,
    maxLength,
    editable,
    pickerType,
    searchPlaceholder,
    showValidationIndicator,
    customErrorText,
    onChange,
    onLeave,
    onEnterKeyPress,
    style
}: PhoneNumberInputProps<CustomStyle>): ReactElement {
    const styles = mergeNativeStyles(defaultStyle, style);

    // Read dynamic expression values
    const defaultCountryVal = defaultCountry && defaultCountry.status === "available" ? defaultCountry.value : "US";
    const preferredCountriesVal =
        preferredCountries && preferredCountries.status === "available" ? preferredCountries.value : undefined;
    const excludedCountriesVal =
        excludedCountries && excludedCountries.status === "available" ? excludedCountries.value : undefined;
    const autoFormatVal = autoFormat && autoFormat.status === "available" ? autoFormat.value : true;
    const flagClickableVal = flagClickable && flagClickable.status === "available" ? flagClickable.value : true;
    const showFlagVal = showFlag && showFlag.status === "available" ? showFlag.value : true;
    const showDialCodeVal = showDialCode && showDialCode.status === "available" ? showDialCode.value : true;
    const showDividerVal = showDivider && showDivider.status === "available" ? showDivider.value : true;
    const showValidationIndicatorVal =
        showValidationIndicator && showValidationIndicator.status === "available"
            ? showValidationIndicator.value
            : true;

    const minVal =
        minLength && minLength.status === "available" && minLength.value !== undefined
            ? Number(minLength.value.toFixed(0))
            : 0;
    const maxVal =
        maxLength && maxLength.status === "available" && maxLength.value !== undefined
            ? Number(maxLength.value.toFixed(0))
            : 0;

    const min = minVal > 0 ? minVal : undefined;
    const max = maxVal > 0 ? maxVal : undefined;

    // Filter country list once based on config
    const availableCountries = useMemo<Country[]>(() => {
        let list = COUNTRIES;
        if (excludedCountriesVal) {
            const excludedList = excludedCountriesVal.split(",").map(c => c.trim().toUpperCase());
            list = list.filter(c => !excludedList.includes(c.iso));
        }
        if (preferredCountriesVal) {
            const preferredList = preferredCountriesVal.split(",").map(c => c.trim().toUpperCase());
            const preferredObjects = list.filter(c => preferredList.includes(c.iso));
            preferredObjects.sort((a, b) => preferredList.indexOf(a.iso) - preferredList.indexOf(b.iso));
            const otherObjects = list.filter(c => !preferredList.includes(c.iso));
            list = [...preferredObjects, ...otherObjects];
        }
        return list;
    }, [excludedCountriesVal, preferredCountriesVal]);

    const [selectedCountry, setSelectedCountry] = useState<Country>(() => {
        const iso = (defaultCountryVal || "US").trim().toUpperCase();
        let list = COUNTRIES;
        if (excludedCountriesVal) {
            const excludedList = excludedCountriesVal.split(",").map(c => c.trim().toUpperCase());
            list = list.filter(c => !excludedList.includes(c.iso));
        }
        return list.find(c => c.iso === iso) || list[0] || COUNTRIES[0];
    });
    const [inputValue, setInputValue] = useState<string>(() => {
        if (phoneNumber.status === "available" && phoneNumber.value) {
            const parsed = parsePhoneNumberFromString(phoneNumber.value);
            if (parsed && parsed.country) {
                const country = COUNTRIES.find(c => c.iso === parsed.country);
                if (country) {
                    return numberFormat === "international"
                        ? new AsYouType().input(phoneNumber.value)
                        : parsed.nationalNumber;
                }
            }
            return phoneNumber.value;
        }
        // Set initial country layout
        const iso = (defaultCountryVal || "US").trim().toUpperCase();
        let list = COUNTRIES;
        if (excludedCountriesVal) {
            const excludedList = excludedCountriesVal.split(",").map(c => c.trim().toUpperCase());
            list = list.filter(c => !excludedList.includes(c.iso));
        }
        const country = list.find(c => c.iso === iso) || list[0] || COUNTRIES[0];
        return numberFormat === "international" ? country.code + " " : "";
    });
    const [localIsValid, setLocalIsValid] = useState<boolean | undefined>(undefined);
    const [pickerVisible, setPickerVisible] = useState(false);

    const lastValueRef = useRef<string | undefined>(undefined);
    const lastDefaultCountryRef = useRef<string | undefined>(undefined);

    // Sync defaultCountry changes once expression resolves
    useEffect(() => {
        const iso = defaultCountryVal ? defaultCountryVal.trim().toUpperCase() : "";
        if (iso && iso !== lastDefaultCountryRef.current) {
            lastDefaultCountryRef.current = iso;
            const country = availableCountries.find(c => c.iso === iso);
            if (country) {
                requestAnimationFrame(() => {
                    setSelectedCountry(country);
                    if (numberFormat === "international" && !inputValue) {
                        setInputValue(country.code + " ");
                    }
                });
            }
        }
    }, [defaultCountryVal, availableCountries, numberFormat, inputValue]);

    // Sync state if Mendix value changes externally
    useEffect(() => {
        const customMaskVal = customMask && customMask.status === "available" ? customMask.value : undefined;
        if (phoneNumber.status === "available" && phoneNumber.value !== lastValueRef.current) {
            lastValueRef.current = phoneNumber.value;
            if (phoneNumber.value) {
                const parsed = parsePhoneNumberFromString(phoneNumber.value);
                if (parsed && parsed.country) {
                    const country = availableCountries.find(c => c.iso === parsed.country);
                    if (country) {
                        let formatted = "";
                        if (numberFormat === "international") {
                            if (customMaskVal) {
                                const prefixDigits = country.code.replace(/\D/g, "");
                                const totalDigits = phoneNumber.value.replace(/\D/g, "");
                                let nationalDigits = totalDigits;
                                if (totalDigits.startsWith(prefixDigits)) {
                                    nationalDigits = totalDigits.slice(prefixDigits.length);
                                }
                                formatted = country.code + " " + formatWithMask(nationalDigits, customMaskVal);
                            } else {
                                formatted = new AsYouType().input(phoneNumber.value);
                            }
                        } else {
                            if (customMaskVal) {
                                formatted = formatWithMask(parsed.nationalNumber, customMaskVal);
                            } else {
                                formatted = autoFormatVal
                                    ? new AsYouType(country.iso as CountryCode).input(parsed.nationalNumber)
                                    : parsed.nationalNumber;
                            }
                        }
                        const isValidVal = parsed.isValid();
                        requestAnimationFrame(() => {
                            setSelectedCountry(country);
                            setInputValue(formatted);
                            setLocalIsValid(isValidVal);
                        });
                        return;
                    }
                }
                // Fallback parsing or standard formatting
                const val = phoneNumber.value;
                requestAnimationFrame(() => {
                    setInputValue(val);
                    setLocalIsValid(undefined);
                });
            } else {
                requestAnimationFrame(() => {
                    setInputValue(numberFormat === "international" ? selectedCountry.code + " " : "");
                    setLocalIsValid(undefined);
                });
            }
        }
    }, [
        phoneNumber.value,
        phoneNumber.status,
        autoFormatVal,
        availableCountries,
        numberFormat,
        selectedCountry.code,
        customMask
    ]);

    // Handle user typing and selection updates
    const updatePhoneNumberValue = (rawInput: string, country: Country): void => {
        let fullE164 = "";
        let isValidNum = false;
        let formattedInput = rawInput;

        const lockDialCodeVal = lockDialCode && lockDialCode.status === "available" ? lockDialCode.value : true;
        const customMaskVal = customMask && customMask.status === "available" ? customMask.value : undefined;

        // Calculate max digits allowed by custom mask if provided
        let maskMaxDigits: number | undefined;
        if (customMaskVal) {
            maskMaxDigits = 0;
            for (const char of customMaskVal) {
                if (char === "#" || char === "9") {
                    maskMaxDigits++;
                }
            }
        }

        if (numberFormat === "international") {
            const prefix = country.code; // e.g. "+1" or "+971"
            let cleanedDigits = rawInput.replace(/\D/g, "");
            const prefixDigits = prefix.replace(/\D/g, "");

            // Force the dial code prefix to always remain at the start if lockDialCodeVal is true
            if (lockDialCodeVal) {
                if (prefixDigits.startsWith(cleanedDigits)) {
                    cleanedDigits = prefixDigits;
                } else if (!cleanedDigits.startsWith(prefixDigits)) {
                    cleanedDigits = prefixDigits + cleanedDigits;
                }
            }

            // Truncate based on custom mask limit first
            if (maskMaxDigits !== undefined) {
                let nationalDigits = cleanedDigits;
                if (cleanedDigits.startsWith(prefixDigits)) {
                    nationalDigits = cleanedDigits.slice(prefixDigits.length);
                }
                if (nationalDigits.length > maskMaxDigits) {
                    nationalDigits = nationalDigits.slice(0, maskMaxDigits);
                    cleanedDigits = prefixDigits + nationalDigits;
                }
            }

            // Hard character limit check: truncate to max digits if configured
            if (max !== undefined && cleanedDigits.length > max) {
                cleanedDigits = cleanedDigits.slice(0, max);
            }

            const inputToParse = "+" + cleanedDigits;
            const parsed = parsePhoneNumberFromString(inputToParse);
            if (parsed) {
                fullE164 = parsed.number;
                isValidNum = parsed.isValid();
            } else {
                fullE164 = inputToParse;
                isValidNum = false;
            }

            // Apply optional min/max validation checks
            if (min !== undefined && cleanedDigits.length < min) {
                isValidNum = false;
            }
            if (max !== undefined && cleanedDigits.length > max) {
                isValidNum = false;
            }

            // Format internationally
            if (customMaskVal) {
                let nationalDigits = cleanedDigits;
                if (cleanedDigits.startsWith(prefixDigits)) {
                    nationalDigits = cleanedDigits.slice(prefixDigits.length);
                }
                formattedInput = prefix + " " + formatWithMask(nationalDigits, customMaskVal);
            } else {
                formattedInput = new AsYouType().input(inputToParse);
            }
        } else {
            // National format (default)
            let digitsOnly = rawInput.replace(/\D/g, "");

            // Truncate based on custom mask limit first
            if (maskMaxDigits !== undefined) {
                if (digitsOnly.length > maskMaxDigits) {
                    digitsOnly = digitsOnly.slice(0, maskMaxDigits);
                }
            }

            // Hard character limit check: truncate to max digits if configured
            if (max !== undefined && digitsOnly.length > max) {
                digitsOnly = digitsOnly.slice(0, max);
            }

            if (digitsOnly.length > 0) {
                const parsed = parsePhoneNumberFromString(digitsOnly, country.iso as CountryCode);
                if (parsed) {
                    fullE164 = parsed.number;
                    isValidNum = parsed.isValid();
                } else {
                    fullE164 = country.code + digitsOnly;
                    isValidNum = false;
                }
            } else {
                fullE164 = "";
                isValidNum = false;
            }

            // Apply optional min/max validation checks
            if (min !== undefined && digitsOnly.length < min) {
                isValidNum = false;
            }
            if (max !== undefined && digitsOnly.length > max) {
                isValidNum = false;
            }

            if (customMaskVal) {
                formattedInput = formatWithMask(digitsOnly, customMaskVal);
            } else {
                formattedInput =
                    autoFormatVal && digitsOnly.length > 0
                        ? new AsYouType(country.iso as CountryCode).input(digitsOnly)
                        : rawInput;
            }
        }

        setInputValue(formattedInput);
        setLocalIsValid(isValidNum);

        // Update Mendix variables
        if (phoneNumber.status === "available" && !phoneNumber.readOnly) {
            lastValueRef.current = fullE164;
            phoneNumber.setValue(fullE164);
        }

        if (countryCode && countryCode.status === "available" && !countryCode.readOnly) {
            countryCode.setValue(country.code);
        }

        if (isoCode && isoCode.status === "available" && !isoCode.readOnly) {
            isoCode.setValue(country.iso);
        }

        if (isValid && isValid.status === "available" && !isValid.readOnly) {
            isValid.setValue(isValidNum);
        }

        // Trigger On Change Action
        if (onChange && onChange.canExecute) {
            onChange.execute();
        }
    };

    const handleChangeText = (text: string): void => {
        // Detect pasted international number starting with '+' (only if country selection is allowed)
        if (flagClickableVal && text.startsWith("+") && text.length > 2) {
            const parsed = parsePhoneNumberFromString(text);
            if (parsed && parsed.country) {
                const country = availableCountries.find(c => c.iso === parsed.country);
                if (country) {
                    setSelectedCountry(country);
                    updatePhoneNumberValue(
                        numberFormat === "international" ? parsed.number : parsed.nationalNumber,
                        country
                    );
                    return;
                }
            }
        }
        updatePhoneNumberValue(text, selectedCountry);
    };

    const handleCountrySelect = (country: Country): void => {
        const previousCountry = selectedCountry;
        setSelectedCountry(country);

        if (numberFormat === "international") {
            // Extract the national digits from the current inputValue
            const previousPrefixDigits = previousCountry.code.replace(/\D/g, "");
            const currentDigits = inputValue.replace(/\D/g, "");

            let nationalDigits = currentDigits;
            if (currentDigits.startsWith(previousPrefixDigits)) {
                nationalDigits = currentDigits.slice(previousPrefixDigits.length);
            }

            // Reconstruct the international value with the new country's prefix
            updatePhoneNumberValue(country.code + nationalDigits, country);
        } else {
            // Recalculate format with current text using the new country settings
            updatePhoneNumberValue(inputValue, country);
        }
    };

    const handleLeave = (): void => {
        if (onLeave && onLeave.canExecute) {
            onLeave.execute();
        }
    };

    const handleEnterPress = (): void => {
        if (onEnterKeyPress && onEnterKeyPress.canExecute) {
            onEnterKeyPress.execute();
        }
    };

    // UI Configuration values
    const placeholderText = placeholder && placeholder.status === "available" ? placeholder.value : "";
    const errorText =
        customErrorText && customErrorText.status === "available" ? customErrorText.value : "Invalid phone number";
    const searchPlaceholderText =
        searchPlaceholder && searchPlaceholder.status === "available"
            ? searchPlaceholder.value
            : "Search country or dial code...";
    const isEditable = editable && editable.status === "available" ? editable.value : true;

    // Use property states combined with local states
    const finalIsValid =
        isValid && isValid.status === "available" && isValid.value !== undefined ? isValid.value : localIsValid;

    // Native Mendix validation message takes priority, otherwise check widget validation
    const mendixValidation = phoneNumber.validation;
    const hasError = mendixValidation !== undefined || (showValidationIndicatorVal && finalIsValid === false);
    const errorTextToShow = mendixValidation || errorText;

    return (
        <>
            <PhoneNumberInputComponent
                value={inputValue}
                onChangeText={handleChangeText}
                placeholder={placeholderText}
                editable={isEditable}
                countryFlag={selectedCountry.flag}
                countryCode={selectedCountry.code}
                onCountryPress={() => setPickerVisible(true)}
                allowSelection={flagClickableVal}
                showFlag={showFlagVal}
                showDialCode={showDialCodeVal}
                showDivider={showDividerVal}
                errorText={errorTextToShow}
                isValid={!hasError}
                style={styles}
                onBlur={handleLeave}
                onSubmitEditing={handleEnterPress}
            />

            <CountryPicker
                visible={pickerVisible}
                onClose={() => setPickerVisible(false)}
                onSelect={handleCountrySelect}
                selectedCountryIso={selectedCountry.iso}
                countries={availableCountries}
                pickerType={pickerType}
                searchPlaceholder={searchPlaceholderText}
                style={styles}
            />
        </>
    );
}
