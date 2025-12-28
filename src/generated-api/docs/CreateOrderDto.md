# CreateOrderDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**shipping_address_id** | **number** | Shipping address ID (from user addresses) | [default to undefined]
**billing_address_id** | **number** | Billing address ID (optional, defaults to shipping) | [optional] [default to undefined]
**payment_method** | **string** | Payment method | [default to undefined]
**shipping_method** | **string** | Shipping method | [default to undefined]
**customer_phone** | **string** | Customer phone (override from address if needed) | [optional] [default to undefined]
**discount_code** | **string** | Discount code (optional) | [optional] [default to undefined]
**customer_note** | **string** | Customer note (optional) | [optional] [default to undefined]

## Example

```typescript
import { CreateOrderDto } from '@networkstore/admin-api-client';

const instance: CreateOrderDto = {
    shipping_address_id,
    billing_address_id,
    payment_method,
    shipping_method,
    customer_phone,
    discount_code,
    customer_note,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
