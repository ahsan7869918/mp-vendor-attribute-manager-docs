# Customer Grid Integration

::: tip Feature Overview
The **Customer Grid Integration** feature allows administrators to expose custom vendor attributes directly in the Magento Admin Customer Grid (`Customers` &rarr; `All Customers`). Administrators can display attribute values as grid columns, filter customers using custom attribute values, and perform full-text searches against custom attributes.
:::

---

## Key Features

- Admin can choose to expose marketplace vendor attributes directly inside the Admin Customer Grid (`Customers → All Customers`).
- Support for adding attributes as customizable grid columns.
- Support for filtering grid records based on attribute values (e.g., filter customers by custom dropdown or date attributes).
- Support for full-text search across custom attribute values inside the Customer Grid.

---

## Configure Attribute Settings <Badge text="Admin Settings" type="warning" />

To integrate a vendor attribute with the Customer Grid, navigate to:

::: tip Navigation Path
**Marketplace Management** &rarr; **Attribute Manager** &rarr; **Add Attribute** (or edit an existing one)
:::

Scroll to the **Attribute Properties** section:

- **Add to Column Options**: Select **Yes** to make this attribute available in the Columns dropdown menu of the Admin Customer Grid. (Yes, No)
- **Use in Filter Options**: Select **Yes** to add this attribute as a filter in the customer grid filter panel. (Yes, No)
- **Grid Filter Condition Type**: Choose how the filter conditions are evaluated (e.g., Full Match, Prefix, etc.). This setting requires *Use in Filter Options* to be set to **Yes**.
- **Use in Search Options**: Select **Yes** to include this attribute's data in full-text searches performed via the customer grid search bar. (Yes, No)

![Grid Integration Configuration Settings 01](/images/attribute-grid-integration-settings-01.png)

![Grid Integration Configuration Settings 02](/images/attribute-grid-integration-settings-02.png)

---

## Admin Workflows <Badge text="Admin Workflows" type="tip" />

### 1. Customer Grid Columns
When **Add to Column Options** is enabled, the attribute appears in the columns list. Check the attribute in the **Columns** dropdown panel to show it as a column in the grid.

![Admin Customer Grid Column Selection](/images/admin-customer-grid-columns.png)

### 2. Customer Grid Filters
When **Use in Filter Options** is enabled, the attribute is added to the **Filters** drawer. Click Filters and enter or select values to filter the customer list.

![Admin Customer Grid Filtering](/images/admin-customer-grid-filters.png)

### 3. Customer Grid Search
When **Use in Search Options** is enabled, typing a value in the main search bar and hitting enter will match against customers with that custom attribute value.

![Admin Customer Grid Full-Text Search](/images/admin-customer-grid-search.png)
