# Phone Number Input Mendix Native Widget

A highly customizable, premium, and feature-rich phone number input widget designed for Mendix Native Mobile applications. Built on top of React Native and `libphonenumber-js`, it offers robust auto-formatting, validation feedback, and multiple country picking experiences (Bottom Sheet or Popup Modal).

---

## Features

- **As-You-Type Auto-Formatting**: Dynamically formats user input according to the chosen country's standards (National or International format).
- **Interactive Country Picker**: Let users search and choose countries via a smooth Bottom Sheet or a centered Modal overlay.
- **Dynamic Predefined Selection**: Define default countries, exclude specific regions, or group preferred countries at the top.
- **Custom Digital Masking**: Apply custom masks (e.g. `###-###-####`) for unique formatting requirements.
- **Dynamic Lock Dial Code**: Locks the international dialing prefix so users cannot delete it.
- **Comprehensive Validation**: Employs industry-standard `libphonenumber-js` validation combined with optional min/max digit constraints.
- **Extensive Style Customization**: Allows deep overriding of every element's visual presentation using native styling objects.

---

## Setup & Usage

To integrate the Phone Number Input widget into your Mendix Native application:

1. **Build/Obtain the Widget**:
   - Ensure the widget package `.mpk` file (located in the `dist/` folder after running a build) is copied to your Mendix project's `widgets/` directory.
   - In Mendix Studio Pro, select **Project** > **Synchronize Project Directory** to load the widget.

2. **Add to Page**:
   - Drag and drop the **Phone Number Input** widget onto a native page. It must reside inside a **Data View** representing the target entity context.

3. **Configure the Data Source**:
   - Set the **Phone Number** property to a String attribute on your entity where the resulting E.164 formatted value (e.g. `+12015550123`) will be stored.
   - Optionally bind **Country Dial Code** (String), **Country ISO Code** (String), and **Is Valid Status** (Boolean) attributes if you need to access those values directly within microflows or other UI components.

---

## Configuration Reference

Here are all the configuration properties available in Mendix Studio Pro:

### 1. Data Source
| Property Key | Property Caption | Type | Required | Description |
| :--- | :--- | :--- | :--- | :--- |
| `phoneNumber` | Phone Number | Attribute (String) | Yes | Stores the formatted E.164 phone number (e.g. `+12015550123`). |
| `countryCode` | Country Dial Code | Attribute (String) | No | Optional attribute to store the selected country's dial code (e.g. `+1`, `+971`). |
| `isoCode` | Country ISO Code | Attribute (String) | No | Optional attribute to store the selected country's ISO code (e.g. `US`, `AE`). |
| `isValid` | Is Valid Status | Attribute (Boolean) | No | Optional attribute to store the validation status of the phone number. |

### 2. Configuration
| Property Key | Property Caption | Type | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `defaultCountry` | Default Country ISO | Expression (String) | `'US'` | Default ISO country code (e.g. `US`, `AE`, `IN`) when the widget first loads. |
| `preferredCountries`| Preferred Countries | Expression (String) | - | Comma-separated list of country ISO codes to display at the top of the picker list (e.g. `AE,US,GB`). |
| `excludedCountries` | Excluded Countries | Expression (String) | - | Comma-separated list of country ISO codes to exclude from the picker selection. |
| `placeholder` | Placeholder | TextTemplate | - | Input field placeholder text. |
| `autoFormat` | Auto Format | Expression (Boolean) | `true` | Controls whether to dynamically format the phone number as the user types. |
| `flagClickable` | Flag Clickable | Expression (Boolean) | `true` | If true, user can click the flag to choose another country. If false, the country is locked. |
| `showFlag` | Show Flag | Expression (Boolean) | `true` | Toggles the visibility of the country flag emoji. |
| `showDialCode` | Show Dial Code | Expression (Boolean) | `true` | Toggles the visibility of the dial code next to the flag. |
| `showDivider` | Show Divider | Expression (Boolean) | `true` | Toggles the vertical line divider between the country selector and input field. |
| `numberFormat` | Number Format | Enumeration | `national` | Choose between `national` (displays without dial code) and `international` (displays dial code in text). |
| `lockDialCode` | Lock Dial Code | Expression (Boolean) | `true` | If true, locks country code prefix in international format to prevent editing. |
| `customMask` | Custom Mask | Expression (String) | - | Custom layout mask (e.g. `###-###-####`). Uses `#` or `9` to match numbers. |
| `editable` | Editable | Expression (Boolean) | `true` | Controls whether the phone number text input is interactive. |

### 3. Picker Settings
| Property Key | Property Caption | Type | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `pickerType` | Picker Type | Enumeration | `bottomSheet` | Choose selector styling layout: `bottomSheet` (slide-up) or `modal` (pop-up). |
| `searchPlaceholder` | Search Placeholder | TextTemplate | - | Placeholder text for the search input in the country picker. |

### 4. Validation Feedback
| Property Key | Property Caption | Type | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `minLength` | Min Length | Expression (Integer) | - | Minimum number of digits required. Set to 0 or leave empty to disable. |
| `maxLength` | Max Length | Expression (Integer) | - | Maximum number of digits allowed. Set to 0 or leave empty to disable. |
| `showValidationIndicator` | Show Validation Styles | Expression (Boolean) | `true` | Controls whether to apply validation status styling (red/green borders). |
| `customErrorText` | Custom Error Message | TextTemplate | - | Text to display below the input row if the phone number is invalid. |

### 5. Events
| Property Key | Property Caption | Type | Description |
| :--- | :--- | :--- | :--- |
| `onChange` | On Change Action | Action | Action triggered when the phone number changes. |
| `onLeave` | On Leave Action | Action | Action triggered when the phone number input loses focus. |
| `onEnterKeyPress` | On Enter Key Press | Action | Action triggered when the user presses the Enter key. |

---

## Styling Guide (External Styling)

Since the Phone Number Input widget is a native Mendix widget, styling is fully customizable using JavaScript or TypeScript stylesheet structures. 

The widget merges your custom styles with its built-in defaults using Mendix's `mergeNativeStyles` utility.

### Styling Properties Structure

You can override individual components by using the following keys in your styling object:

```javascript
// Style object keys and their type signatures:
{
    container: ViewStyle,              // Outer container enclosing label, input row, and error text
    label: TextStyle,                  // Styled text for the input label
    inputRow: ViewStyle,               // Row enclosing flag selector, divider, and text input
    inputRowDisabled: ViewStyle,       // Row styling when the widget is disabled
    inputRowFocused: ViewStyle,        // Row styling when the text input is focused
    inputRowValid: ViewStyle,          // Row styling when valid input is present (and styling is enabled)
    inputRowInvalid: ViewStyle,        // Row styling when invalid input is present
    flagButton: ViewStyle,             // Button area for flag + dial code selection
    flagButtonDisabled: ViewStyle,     // Styling for flag button when selection is disabled
    flagText: TextStyle,               // Text style for the emoji flag
    countryCodeText: TextStyle,        // Text style for dial code (e.g. +1) next to the flag
    chevronText: TextStyle,            // Text style for dropdown chevron arrow icon
    divider: ViewStyle,                // The vertical line separating selector and input
    textInput: TextStyle,              // Text input field style
    textInputDisabled: TextStyle,      // Text input field style when disabled
    errorText: TextStyle,              // Error text displayed below input row when invalid
    
    // Picker/Modal specific styles:
    modalOverlay: ViewStyle,           // Backdrop overlay behind the picker sheet/modal
    bottomSheetContainer: ViewStyle,   // Bottom sheet layout container (only for pickerType = bottomSheet)
    modalContainer: ViewStyle,         // Popup modal layout container (only for pickerType = modal)
    modalHeader: ViewStyle,            // Header row of the picker
    modalTitle: TextStyle,             // Title text ("Select Country") in the header
    closeButton: ViewStyle,            // Header close button wrap
    closeButtonText: TextStyle,        // Text style for the close action (e.g. '✕')
    searchContainer: ViewStyle,        // Search bar wrapper in the picker
    searchInput: TextStyle,            // Text style inside the search text input
    listContainer: ViewStyle,          // Scrollable list container enclosing country items
    countryItem: ViewStyle,            // Individual list item layout
    countryItemText: TextStyle,        // Base text style inside country list items
    countryItemName: TextStyle,        // Text style for the country name (e.g. "United States")
    countryItemCode: TextStyle,        // Text style for the country dial code (e.g. "+1")
    countryItemFlag: TextStyle,        // Text style for the flag within list item
    selectedCountryItem: ViewStyle     // Styling applied to the currently selected country in the list
}
```

### Example Styling Implementation

1. **Create Style File**:
   Create a new file in your Mendix project directory: `theme/native/customPhoneInput.js` (or `.ts`):

   ```javascript
   import { Platform } from "react-native";

   export const customPhoneInputStyle = {
       container: {
           marginVertical: 10,
           paddingHorizontal: 4
       },
       label: {
           color: "#2C3E50",
           fontSize: 14,
           fontWeight: "600",
           marginBottom: 8
       },
       inputRow: {
           borderWidth: 1.5,
           borderColor: "#CBD5E1",
           borderRadius: 8,
           backgroundColor: "#F8FAFC",
           height: 48,
           paddingHorizontal: 12
       },
       inputRowFocused: {
           borderColor: "#3B82F6",
           backgroundColor: "#FFFFFF",
           elevation: 2,
           shadowColor: "#3B82F6",
           shadowOffset: { width: 0, height: 1 },
           shadowOpacity: 0.2,
           shadowRadius: 2
       },
       inputRowValid: {
           borderColor: "#10B981"
       },
       inputRowInvalid: {
           borderColor: "#EF4444"
       },
       flagButton: {
           paddingRight: 6
       },
       countryCodeText: {
           color: "#1E293B",
           fontSize: 15,
           fontWeight: "500"
       },
       divider: {
           width: 1,
           backgroundColor: "#CBD5E1",
           height: "40%",
           marginHorizontal: 10
       },
       textInput: {
           fontSize: 15,
           color: "#0F172A"
       },
       errorText: {
           color: "#EF4444",
           fontSize: 12,
           marginTop: 4,
           fontWeight: "500"
       },
       // Country Picker customization
       modalOverlay: {
           backgroundColor: "rgba(15, 23, 42, 0.6)"
        },
       bottomSheetContainer: {
           borderTopLeftRadius: 24,
           borderTopRightRadius: 24,
           backgroundColor: "#FFFFFF",
           paddingBottom: Platform.OS === "ios" ? 20 : 0
       },
       searchContainer: {
           backgroundColor: "#F1F5F9",
           borderRadius: 8,
           paddingHorizontal: 10,
           height: 42
       },
       searchInput: {
           fontSize: 14,
           color: "#0F172A"
       },
       countryItem: {
           borderBottomWidth: 1,
           borderBottomColor: "#F1F5F9",
           paddingVertical: 14
       },
       selectedCountryItem: {
           backgroundColor: "#EFF6FF"
       },
       countryItemName: {
           fontSize: 15,
           color: "#1E293B"
       },
       countryItemCode: {
           fontSize: 14,
           color: "#64748B",
           fontWeight: "600"
       }
   };
   ```

2. **Register Custom Style**:
   Import and register the style in your Mendix project's main stylesheet entry (typically `theme/native/main.js` or `theme/native/styles.js`):

   ```javascript
   import * as customWidgets from "./customPhoneInput";

   module.exports = [
       // ...other registered styles
       customWidgets
   ];
   ```

3. **Apply Style in Studio Pro**:
   - Open your layout/page containing the **Phone Number Input** widget in Studio Pro.
   - Click the widget to select it, and view the **Properties** panel.
   - Go to the **Appearance** tab.
   - In the **Class** field, type: `customPhoneInputStyle` (representing the exported style object).
