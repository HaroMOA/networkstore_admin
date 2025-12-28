# UpdateOrderStatusDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**status_id** | **number** | New order status ID | [default to undefined]
**note** | **string** | Note about status change (optional) | [optional] [default to undefined]
**tracking_number** | **string** | Tracking number for shipping (optional) | [optional] [default to undefined]
**payment_status** | **string** | Payment status (optional) | [optional] [default to undefined]
**admin_note** | **string** | Admin internal notes (optional) | [optional] [default to undefined]

## Example

```typescript
import { UpdateOrderStatusDto } from '@networkstore/admin-api-client';

const instance: UpdateOrderStatusDto = {
    status_id,
    note,
    tracking_number,
    payment_status,
    admin_note,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
