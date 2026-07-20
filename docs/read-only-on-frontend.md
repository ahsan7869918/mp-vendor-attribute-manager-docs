# Read-only on Frontend

::: tip Feature Overview
The **Read-only on Frontend** feature allows store administrators to display vendor attributes on the storefront while preventing customers or sellers from modifying them. This is ideal for showing administrative data, internal vendor levels, system-generated badges, or ratings that the seller must see but should not have permission to alter.
:::

---

## Key Features

- Admin can make specific vendor attributes read-only for customers/vendors on the storefront.
- Read-only attributes remain fully visible on frontend forms, but their inputs are disabled, preventing any modifications.
- Frontend controllers sanitize input to prevent malicious submission or modification of read-only fields.

---

## Configure Attribute Settings <Badge text="Admin Settings" type="warning" />

To configure an attribute as read-only, navigate to:

::: tip Navigation Path
**Marketplace Management** &rarr; **Attribute Manager** &rarr; **Add Attribute** (or edit an existing one)
:::

Scroll to the **Attribute Properties** section:

- **Read-only on Frontend**: Select **Yes** to make this attribute visible on the frontend but not editable by sellers or customers. (Yes, No)

![Read-only Configuration Settings](/images/attribute-readonly-settings-01.png)

![Read-only Configuration Settings List](/images/attribute-readonly-settings-02.png)

---

## Storefront Workflows <Badge text="Storefront" type="tip" />

### 1. Customer Registration
On the registration form (`customer/account/create/`), read-only attributes are rendered with their default/pre-filled value, but the inputs are disabled. Registrants can review the values but cannot edit or change them.

![Customer Registration Read-only Fields](/images/customer-registration-readonly.png)

### 2. Customer Account Edit / Custom Fields
On the Custom Fields page (`vendorattribute/account/customfields/`), read-only fields are locked. The seller/customer cannot change the values, and saving the form does not impact these database fields.

![Customer Edit Custom Fields Read-only](/images/customer-edit-readonly.png)

### 3. Seller Profile Edit
On the Seller Profile Edit page (`marketplace/account/editprofile/`), read-only attributes are loaded as disabled inputs. Sellers cannot change administrative records like internal seller badges or rating labels.

![Seller Profile Edit Read-only Fields](/images/seller-edit-readonly.png)
