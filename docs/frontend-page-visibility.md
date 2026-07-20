# Frontend Page Visibility

::: tip Feature Overview
The **Frontend Page Visibility** feature provides administrators with granular, page-level control over where custom vendor attributes are displayed on the storefront. Instead of a global show/hide switch, attributes can be selectively enabled for registration, customer custom fields edit pages, or seller profile edit pages depending on the context.
:::

---

## Key Features

- Granular, per-attribute control over visibility across specific storefront pages.
- Allows attributes to be displayed exclusively on relevant pages (e.g., showing some fields during registration but not on the seller profile edit page).

---

## Configure Attribute Settings <Badge text="Admin Settings" type="warning" />

To configure storefront visibility for an attribute, navigate to:

::: tip Navigation Path
**Marketplace Management** &rarr; **Attribute Manager** &rarr; **Add Attribute** (or edit an existing one)
:::

Scroll to the **Attribute Properties** section:

- **Show on Customer Registration Page**: Toggle visibility on the customer registration page (`customer/account/create/`). (Yes, No)
- **Show on Customer Information Edit Page**: Toggle visibility on the customer/vendor custom fields edit page (`vendorattribute/account/customfields/`). (Yes, No)
- **Show on Seller Profile Edit Page**: Toggle visibility on the seller profile edit page (`marketplace/account/editprofile/`). (Yes, No)

![Frontend Page Visibility Configuration 01](/images/attribute-visibility-settings-01.png)

![Frontend Page Visibility Configuration 02](/images/attribute-visibility-settings-02.png)

---

## Storefront Workflows <Badge text="Storefront" type="tip" />

### 1. Customer Registration Form
Only attributes with **Show on Customer Registration Page** set to **Yes** will render during registration. All other attributes are completely hidden.

![Customer Registration Page Visibility](/images/registration-visibility-check.png)

### 2. Customer Information Edit (Custom Fields)
Only attributes with **Show on Customer Information Edit Page** set to **Yes** are loaded and displayed on the customer-facing Custom Fields form.

![Customer Custom Fields Page Visibility](/images/customer-edit-visibility-check.png)

### 3. Seller Profile Edit
Only attributes with **Show on Seller Profile Edit Page** set to **Yes** are rendered on the Seller Profile Edit form.

![Seller Profile Edit Page Visibility](/images/seller-edit-visibility-check.png)
