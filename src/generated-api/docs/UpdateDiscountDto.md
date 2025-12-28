# UpdateDiscountDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**code** | **string** |  | [optional] [default to undefined]
**description** | **string** |  | [optional] [default to undefined]
**discount_type** | **string** |  | [optional] [default to undefined]
**discount_value** | **number** | Percentage (1-100) or amount in VND | [optional] [default to undefined]
**min_order_amount** | **number** |  | [optional] [default to undefined]
**max_discount_amount** | **number** |  | [optional] [default to undefined]
**max_uses** | **number** |  | [optional] [default to undefined]
**max_uses_per_user** | **number** |  | [optional] [default to 1]
**starts_at** | **string** |  | [optional] [default to undefined]
**ends_at** | **string** |  | [optional] [default to undefined]
**is_active** | **boolean** |  | [optional] [default to undefined]

## Example

```typescript
import { UpdateDiscountDto } from '@networkstore/admin-api-client';

const instance: UpdateDiscountDto = {
    code,
    description,
    discount_type,
    discount_value,
    min_order_amount,
    max_discount_amount,
    max_uses,
    max_uses_per_user,
    starts_at,
    ends_at,
    is_active,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
