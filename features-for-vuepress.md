# Attribute Default Values

## Key Features

- Admin can configure default values for Text Field, Text Area, Date, Checkbox, Dropdown, and Multiple Select vendor attributes.
- Custom attributes automatically render with their pre-configured default values on storefront forms for new registrations or edits.
- Supports multi-select default options and checkbox default status (Checked / Unchecked).
- Automatic database-level assignment of default values if they are not explicitly set, ensuring backend consistency.

## Configure Attribute Settings

Navigate to:

**Marketplace Management → Attribute Manager → Add Attribute (or Edit Attribute)**

Under the **Attribute Properties** section:

- **Default Value (Text Field)**: Configures the default string text for the Text Field attribute type. (Text input)
- **Default Value (Text Area)**: Configures the default multiline string text for the Text Area attribute type. (Textarea input)
- **Default Value (Date)**: Configures the default date for the Date attribute type. (Datepicker input, format: `yyyy-MM-dd`)
- **Default Value (Checkbox)**: Configures the default state (Checked or Unchecked) for the Checkbox attribute type. (Yes, No dropdown)
- **Default Value (Dropdown / Multiple Select)**: For option-based attributes (Dropdown and Multiple Select), default values are set by selecting the default checkbox/radio option next to the option values in the **Manage Options** grid.

![alt text](images/attribute-default-value-settings-01.png)

![alt text](images/attribute-default-value-settings-02.png)

![alt text](images/attribute-default-value-settings-03.png)

![alt text](images/attribute-default-value-settings-04.png)

## Storefront Workflows

### 1. Customer Registration Form
When a new customer/seller navigates to the registration page (`customer/account/create/`) and selects the appropriate attribute group, all vendor/customer attributes are pre-populated with their default values (e.g., checkbox is checked, text inputs are pre-filled, dropdown has the default option pre-selected).

![alt text](images/customer-registration-default-values.png)

### 2. Customer Account Edit / Custom Fields Form
When a customer/seller navigates to the Custom Fields page (`vendorattribute/account/customfields/`), if any attribute has not been customized or saved yet, it displays the configured default value. Saving the form persists this value for the customer.

![alt text](images/customer-edit-default-values.png)

### 3. Seller Profile Edit Form
When a seller accesses the Seller Profile Edit page (`marketplace/account/editprofile/`), the default values for active attributes are pre-filled on the form for the seller's review and editing.

![alt text](images/seller-edit-default-values.png)

### 4. Seller Profile Page (Additional Info)
When a customer views a seller's profile storefront page, the attributes and their default values are displayed under the **Additional Info** tab (provided no customized values have overwritten them).

![alt text](images/seller-profile-default-values.png)



# Read-only on Frontend

## Key Features

- Admin can make specific vendor attributes read-only for customers/vendors on the storefront.
- Read-only attributes remain fully visible on frontend forms, but their inputs are disabled, preventing any modifications.
- Frontend controllers sanitize input to prevent malicious submission or modification of read-only fields.

## Configure Attribute Settings

Navigate to:

**Marketplace Management → Attribute Manager → Add Attribute (or Edit Attribute)**

Under the **Attribute Properties** section:

- **Read-only on Frontend**: Select **Yes** to make this attribute visible on the frontend but not editable by vendors/customers. (Yes, No)

![alt text](images/attribute-readonly-settings-01.png)

![alt text](images/attribute-readonly-settings-02.png)

## Storefront Workflows

### 1. Customer Registration
On the account registration form (`customer/account/create/`), read-only attributes are rendered on the page, but their inputs are disabled (`disabled="disabled"` attribute applied in HTML). Users can see the default/pre-filled value but cannot interact with or edit it.

![alt text](images/customer-registration-readonly.png)

### 2. Customer Account Edit / Custom Fields
On the Custom Fields page (`vendorattribute/account/customfields/`), these attributes are displayed in a disabled state. The vendor/customer cannot modify these values, and saving the form will not alter the database values.

![alt text](images/customer-edit-readonly.png)

### 3. Seller Profile Edit
On the Seller Profile Edit page (`marketplace/account/editprofile/`), the read-only attributes are rendered as disabled fields, preventing the seller from editing predefined information (such as internal ratings or levels).

![alt text](images/seller-edit-readonly.png)



# Frontend Page Visibility

## Key Features

- Granular, per-attribute control over visibility across specific storefront pages.
- Allows attributes to be displayed exclusively on relevant pages (e.g., showing some fields during registration but not on the seller profile edit page).

## Configure Attribute Settings

Navigate to:

**Marketplace Management → Attribute Manager → Add Attribute (or Edit Attribute)**

Under the **Attribute Properties** section:

- **Show on Customer Registration Page**: Toggle visibility on the customer registration page (`customer/account/create/`). (Yes, No)
- **Show on Customer Information Edit Page**: Toggle visibility on the customer/vendor custom fields edit page (`vendorattribute/account/customfields/`). (Yes, No)
- **Show on Seller Profile Edit Page**: Toggle visibility on the seller profile edit page (`marketplace/account/editprofile/`). (Yes, No)

![alt text](images/attribute-visibility-settings-01.png)

![alt text](images/attribute-visibility-settings-02.png)

## Storefront Workflows

### 1. Customer Registration Form
Only attributes with **Show on Customer Registration Page** set to **Yes** will render during account creation. All other attributes are completely hidden from the registration forms.

![alt text](images/registration-visibility-check.png)

### 2. Customer Information Edit (Custom Fields)
Only attributes with **Show on Customer Information Edit Page** set to **Yes** are loaded and displayed on the Custom Fields page.

![alt text](images/customer-edit-visibility-check.png)

### 3. Seller Profile Edit
Only attributes with **Show on Seller Profile Edit Page** set to **Yes** are loaded and displayed on the Seller Profile Edit page.

![alt text](images/seller-edit-visibility-check.png)



# Customer Grid Integration

## Key Features

- Admin can choose to expose marketplace vendor attributes directly inside the Admin Customer Grid (`Customers → All Customers`).
- Support for adding attributes as customizable grid columns.
- Support for filtering grid records based on attribute values (e.g., filter customers by custom dropdown or date attributes).
- Support for full-text search across custom attribute values inside the Customer Grid.

## Configure Attribute Settings

Navigate to:

**Marketplace Management → Attribute Manager → Add Attribute (or Edit Attribute)**

Under the **Attribute Properties** section:

- **Add to Column Options**: Select **Yes** to add this attribute to the list of column options in the customer grid. (Yes, No)
- **Use in Filter Options**: Select **Yes** to add this attribute to the list of filter options in the customer grid filters panel. (Yes, No)
- **Grid Filter Condition Type**: Configures the comparison method for filters. (Full Match, Prefix, etc. Dependent on *Use in Filter Options* being set to **Yes**).
- **Use in Search Options**: Select **Yes** to include this attribute's values in customer grid searches. (Yes, No)

![alt text](images/attribute-grid-integration-settings-01.png)

![alt text](images/attribute-grid-integration-settings-02.png)

## Admin Workflows

### 1. Customer Grid Columns
When **Add to Column Options** is enabled, the attribute appears in the customer grid columns dropdown list. Once selected, it displays as a column showing each customer's saved attribute value.

![alt text](images/admin-customer-grid-columns.png)

### 2. Customer Grid Filters
When **Use in Filter Options** is enabled, the attribute appears as a filter input in the customer grid filter panel. Admins can select, input, or toggle options to narrow down the customer list based on their attribute values.

![alt text](images/admin-customer-grid-filters.png)

### 3. Customer Grid Search
When **Use in Search Options** is enabled, admins can search for customer records by inputting the attribute value into the customer grid main search box, matching all relevant records.

![alt text](images/admin-customer-grid-search.png)
