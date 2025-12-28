# UpdateAddressDto


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**recipient_name** | **string** | Recipient name | [optional] [default to undefined]
**phone** | **string** | Phone number (Vietnamese format) | [optional] [default to undefined]
**address_line** | **string** | Full address line (street, building, etc.) | [optional] [default to undefined]
**city** | **string** | City/Province | [optional] [default to undefined]
**district** | **string** | District (optional) | [optional] [default to undefined]
**ward** | **string** | Ward/Commune (optional) | [optional] [default to undefined]
**postal_code** | **string** | Postal code (optional, 5-10 digits) | [optional] [default to undefined]
**address_type** | **string** | Address type | [optional] [default to AddressTypeEnum_HOME]

## Example

```typescript
import { UpdateAddressDto } from '@networkstore/admin-api-client';

const instance: UpdateAddressDto = {
    recipient_name,
    phone,
    address_line,
    city,
    district,
    ward,
    postal_code,
    address_type,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
