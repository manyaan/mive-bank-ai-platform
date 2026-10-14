
# Product Database

## Product

Stores products available in the catalogue

Table Name: PRODUCTS


| COLUMN            | TYPE         | NULLABLE | KEY | DESCRIPTION                                                |
|-------------------|--------------|----------|-----|------------------------------------------------------------|
| ID                | UUID         | NO       | PK  |                                                            |
| NAME              | VARCHAR(255) | NO       |     | Display Name of the product                                |
| CODE              | VARCHAR(10)  | NO       |     | Code used across banking systems                           |
| DESCRIPTION       | VARCHAR(500) | NO       |     | Description of the product.                                |
| CATEGORY          | VARCHAR(255) | NO       |     | Product category of the product.                           |
| LAST_UPDATED_DATE | TIMESTAMPTZ  | NO       |     | Date when the product was last updated.                    |
| LAST_UPDATED_BY   | VARCHAR(255) | NO       |     | User or service who updated.                               |
| CREATED_DATE      | TIMESTAMPTZ  | NO       |     | Date when the product was created.                         |
| CREATED_BY        | VARCHAR(255) | NO       |     | User or service who created.                               |
| EFFECTIVE_FROM    | TIMESTAMPTZ  | NO       |     | Date from which the product is available to customers.     |
| EFFECTIVE_TO      | TIMESTAMPTZ  | NO       |     | Date from which the product is NOT available to customers. |


## Product Features

Stores the features of products.

Table Name: PRODUCT_FEATURES

## Fees

Stores the fees for products.

Table Name: FEES

## Product Categories