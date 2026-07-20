# Attribute Default Values

::: tip Feature Overview
The **Attribute Default Values** feature allows administrators to pre-configure baseline values for custom vendor attributes. When new sellers register or edit their profiles, these fields are pre-filled automatically. This ensures data consistency, accelerates onboarding, and reduces user entry errors across various field types including texts, checkboxes, dates, dropdowns, and multi-select elements.
:::

---

## Key Features

- Admin can configure default values for Text Field, Text Area, Date, Checkbox, Dropdown, and Multiple Select vendor attributes.
- Custom attributes automatically render with their pre-configured default values on storefront forms for new registrations or edits.
- Supports multi-select default options and checkbox default status (Checked / Unchecked).
- Automatic database-level assignment of default values if they are not explicitly set, ensuring backend consistency.

---

## Configure Attribute Settings <Badge text="Admin Settings" type="warning" />

To configure default values for an attribute, navigate to:

::: tip Navigation Path
**Marketplace Management** &rarr; **Attribute Manager** &rarr; **Add Attribute** (or edit an existing one)
:::

Scroll to the **Attribute Properties** section:

- **Default Value (Text Field)**: Configures the default string text for the Text Field attribute type.
- **Default Value (Text Area)**: Configures the default multiline string text for the Text Area attribute type.
- **Default Value (Date)**: Configures the default date for the Date attribute type (datepicker input, format: `yyyy-MM-dd`).
- **Default Value (Checkbox)**: Configures the default state (*Checked* or *Unchecked*) for the Checkbox attribute type.
- **Default Value (Dropdown / Multiple Select)**: For option-based attributes, select the radio button or checkbox in the **Is Default** column next to your options in the **Manage Options** grid.

![Attribute Default Value Settings - Text & Date Field](/images/attribute-default-value-settings-01.png)

![Attribute Default Value Settings - Checkbox Field](/images/attribute-default-value-settings-02.png)

![Attribute Default Value Settings - Options Grid Dropdown Default](/images/attribute-default-value-settings-03.png)

![Attribute Default Value Settings - Options Grid Multiselect Default](/images/attribute-default-value-settings-04.png)

---

## Storefront Workflows <Badge text="Storefront" type="tip" />

### 1. Customer Registration Form
When a new customer/seller navigates to the registration page (`customer/account/create/`) and selects their seller group, all custom attributes are automatically populated with the configured default values (checkboxes are checked/unchecked, input fields pre-filled, and dropdown/multi-select options pre-selected).

![Customer Registration Default Values](/images/customer-registration-default-values.png)

### 2. Customer Account Edit / Custom Fields Form
When a customer/seller navigates to the Custom Fields page (`vendorattribute/account/customfields/`), if any attribute has not been customized or saved yet, it displays the configured default value. Saving the form persists this value for the customer.

![Customer Edit Default Values](/images/customer-edit-default-values.png)

### 3. Seller Profile Edit Form
When a seller accesses the Seller Profile Edit page (`marketplace/account/editprofile/`), the default values for active attributes are pre-filled on the form for the seller's review and editing.

![Seller Profile Edit Form Default Values](/images/seller-edit-default-values.png)

### 4. Seller Profile Page (Additional Info)
When a customer views a seller's profile storefront page, the attributes and their default values are displayed under the **Additional Info** tab (provided no customized values have overwritten them).

![Seller Profile Page Default Values](/images/seller-profile-default-values.png)
