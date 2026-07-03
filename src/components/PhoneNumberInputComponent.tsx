import { ReactElement, useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View, ViewStyle, TextStyle } from "react-native";

export interface PhoneNumberInputComponentStyle {
    container?: ViewStyle;
    label?: TextStyle;
    inputRow?: ViewStyle;
    inputRowFocused?: ViewStyle;
    inputRowValid?: ViewStyle;
    inputRowInvalid?: ViewStyle;
    flagButton?: ViewStyle;
    flagButtonDisabled?: ViewStyle;
    flagText?: TextStyle;
    countryCodeText?: TextStyle;
    chevronText?: TextStyle;
    divider?: ViewStyle;
    textInput?: TextStyle;
    textInputDisabled?: ViewStyle;
    errorText?: TextStyle;
}

interface PhoneNumberInputComponentProps {
    value: string;
    onChangeText: (text: string) => void;
    placeholder?: string;
    editable?: boolean;
    countryFlag?: string;
    countryCode?: string;
    onCountryPress?: () => void;
    allowSelection?: boolean;
    showFlag?: boolean;
    showDialCode?: boolean;
    showDivider?: boolean;
    label?: string;
    errorText?: string;
    isValid?: boolean;
    style?: PhoneNumberInputComponentStyle;
    onFocus?: () => void;
    onBlur?: () => void;
    onSubmitEditing?: () => void;
}

export function PhoneNumberInputComponent({
    value,
    onChangeText,
    placeholder,
    editable = true,
    countryFlag = "🇺🇸",
    countryCode = "+1",
    onCountryPress,
    allowSelection = true,
    showFlag = true,
    showDialCode = true,
    showDivider = true,
    label,
    errorText,
    isValid,
    style = {},
    onFocus,
    onBlur,
    onSubmitEditing
}: PhoneNumberInputComponentProps): ReactElement {
    const [isFocused, setIsFocused] = useState(false);

    const handleFocus = (): void => {
        setIsFocused(true);
        if (onFocus) {
            onFocus();
        }
    };

    const handleBlur = (): void => {
        setIsFocused(false);
        if (onBlur) {
            onBlur();
        }
    };

    // Determine row style based on state (focused)
    const getRowStyle = (): ViewStyle[] => {
        const rowStyles: ViewStyle[] = [styles.inputRow, style.inputRow || {}];

        if (!editable) {
            rowStyles.push(styles.inputRowDisabled);
        } else if (isFocused) {
            rowStyles.push(styles.inputRowFocused, style.inputRowFocused || {});
        }

        return rowStyles;
    };

    const isFlagSelectionEnabled = editable && allowSelection;

    return (
        <View style={[styles.container, style.container]}>
            {/* Label */}
            {label && <Text style={[styles.label, style.label]}>{label}</Text>}

            {/* Input Wrapper Row */}
            <View style={getRowStyle()}>
                {/* Flag Button selector */}
                {(showFlag || showDialCode) && (
                    <>
                        <TouchableOpacity
                            style={[
                                styles.flagButton,
                                style.flagButton || {},
                                !showDialCode && { paddingRight: 4 },
                                !isFlagSelectionEnabled && (styles.flagButtonDisabled || style.flagButtonDisabled || {})
                            ]}
                            onPress={onCountryPress}
                            disabled={!isFlagSelectionEnabled}
                            activeOpacity={0.7}
                        >
                            {showFlag && <Text style={[styles.flagText, style.flagText]}>{countryFlag}</Text>}
                            {showDialCode && (
                                <Text style={[styles.countryCodeText, style.countryCodeText]}>{countryCode}</Text>
                            )}
                            {isFlagSelectionEnabled && <Text style={[styles.chevronText, style.chevronText]}>▼</Text>}
                        </TouchableOpacity>

                        {/* Vertical Divider */}
                        {showDivider && <View style={[styles.divider, style.divider]} />}
                    </>
                )}

                {/* Phone Number Input */}
                <TextInput
                    style={[
                        styles.textInput,
                        style.textInput || {},
                        !editable && (styles.textInputDisabled || style.textInputDisabled || {})
                    ]}
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    placeholderTextColor="#A0AEC0"
                    keyboardType="phone-pad"
                    editable={editable}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    onSubmitEditing={onSubmitEditing}
                    returnKeyType="done"
                    textContentType="telephoneNumber"
                />
            </View>

            {/* Error Message */}
            {isValid === false && errorText && <Text style={[styles.errorText, style.errorText]}>{errorText}</Text>}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        width: "100%",
        marginVertical: 8
    },
    label: {
        fontSize: 14,
        fontWeight: "600",
        color: "#4A5568",
        marginBottom: 6
    },
    inputRow: {
        flexDirection: "row",
        alignItems: "center",
        borderWidth: 1.5,
        borderColor: "#E2E8F0",
        borderRadius: 10,
        backgroundColor: "#FFFFFF",
        height: 52,
        paddingHorizontal: 12
    },
    inputRowDisabled: {
        backgroundColor: "#EDF2F7",
        borderColor: "#E2E8F0"
    },
    inputRowFocused: {
        borderColor: "#3182CE"
    },
    inputRowValid: {
        borderColor: "#48BB78"
    },
    inputRowInvalid: {
        borderColor: "#F56565"
    },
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
        fontSize: 16,
        fontWeight: "500",
        color: "#2D3748",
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
    textInput: {
        flex: 1,
        height: "100%",
        fontSize: 16,
        color: "#2D3748",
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
        fontWeight: "500"
    }
});
