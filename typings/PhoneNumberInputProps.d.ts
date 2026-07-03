/**
 * This file was generated from PhoneNumberInput.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { ActionValue, DynamicValue, EditableValue } from "mendix";
import { Big } from "big.js";
import { CSSProperties } from "react";

export type NumberFormatEnum = "national" | "international";

export type PickerTypeEnum = "bottomSheet" | "modal";

export interface PhoneNumberInputProps<Style> {
    name: string;
    style: Style[];
    phoneNumber: EditableValue<string>;
    countryCode?: EditableValue<string>;
    isoCode?: EditableValue<string>;
    isValid?: EditableValue<boolean>;
    defaultCountry?: DynamicValue<string>;
    preferredCountries?: DynamicValue<string>;
    excludedCountries?: DynamicValue<string>;
    placeholder?: DynamicValue<string>;
    autoFormat?: DynamicValue<boolean>;
    flagClickable?: DynamicValue<boolean>;
    showFlag?: DynamicValue<boolean>;
    showDialCode?: DynamicValue<boolean>;
    showDivider?: DynamicValue<boolean>;
    numberFormat: NumberFormatEnum;
    lockDialCode?: DynamicValue<boolean>;
    customMask?: DynamicValue<string>;
    editable?: DynamicValue<boolean>;
    pickerType: PickerTypeEnum;
    searchPlaceholder?: DynamicValue<string>;
    minLength?: DynamicValue<Big>;
    maxLength?: DynamicValue<Big>;
    showValidationIndicator?: DynamicValue<boolean>;
    customErrorText?: DynamicValue<string>;
    onChange?: ActionValue;
    onLeave?: ActionValue;
    onEnterKeyPress?: ActionValue;
}

export interface PhoneNumberInputPreviewProps {
    /**
     * @deprecated Deprecated since version 9.18.0. Please use class property instead.
     */
    className: string;
    class: string;
    style: string;
    styleObject?: CSSProperties;
    readOnly: boolean;
    renderMode: "design" | "xray" | "structure";
    translate: (text: string) => string;
    phoneNumber: string;
    countryCode: string;
    isoCode: string;
    isValid: string;
    defaultCountry: string;
    preferredCountries: string;
    excludedCountries: string;
    placeholder: string;
    autoFormat: string;
    flagClickable: string;
    showFlag: string;
    showDialCode: string;
    showDivider: string;
    numberFormat: NumberFormatEnum;
    lockDialCode: string;
    customMask: string;
    editable: string;
    pickerType: PickerTypeEnum;
    searchPlaceholder: string;
    minLength: string;
    maxLength: string;
    showValidationIndicator: string;
    customErrorText: string;
    onChange: {} | null;
    onLeave: {} | null;
    onEnterKeyPress: {} | null;
}
