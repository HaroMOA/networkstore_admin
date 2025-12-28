# ProductsApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**productsControllerAdvancedSearch**](#productscontrolleradvancedsearch) | **POST** /api/v1/products/search | Advanced product search with relevance scoring|
|[**productsControllerCompareProducts**](#productscontrollercompareproducts) | **POST** /api/v1/products/compare | Compare 2-4 products side by side|
|[**productsControllerCreate**](#productscontrollercreate) | **POST** /api/v1/products | Create a new product (Admin only)|
|[**productsControllerFindAll**](#productscontrollerfindall) | **GET** /api/v1/products | Get all products with filters, search, and pagination|
|[**productsControllerFindBySlug**](#productscontrollerfindbyslug) | **GET** /api/v1/products/slug/{slug} | Get a product by slug (SEO-friendly)|
|[**productsControllerFindOne**](#productscontrollerfindone) | **GET** /api/v1/products/{id} | Get a product by ID|
|[**productsControllerGetFeatured**](#productscontrollergetfeatured) | **GET** /api/v1/products/featured | Get featured products|
|[**productsControllerGetFilterOptions**](#productscontrollergetfilteroptions) | **GET** /api/v1/products/filters/options | Get available filter options (brands, price range, categories)|
|[**productsControllerGetRelatedProducts**](#productscontrollergetrelatedproducts) | **GET** /api/v1/products/{id}/related | Get related products by category|
|[**productsControllerGetSuggestions**](#productscontrollergetsuggestions) | **GET** /api/v1/products/suggestions/{query} | Get product suggestions for autocomplete|
|[**productsControllerRemove**](#productscontrollerremove) | **DELETE** /api/v1/products/{id} | Delete a product - soft delete (Admin only)|
|[**productsControllerToggleActive**](#productscontrollertoggleactive) | **PATCH** /api/v1/products/{id}/toggle-active | Toggle product active status (Admin only)|
|[**productsControllerToggleFeatured**](#productscontrollertogglefeatured) | **PATCH** /api/v1/products/{id}/toggle-featured | Toggle product featured status (Admin only)|
|[**productsControllerUpdate**](#productscontrollerupdate) | **PATCH** /api/v1/products/{id} | Update a product (Admin only)|
|[**productsControllerUpdateStock**](#productscontrollerupdatestock) | **PATCH** /api/v1/products/{id}/stock | Update product stock quantity (Admin only)|

# **productsControllerAdvancedSearch**
> productsControllerAdvancedSearch(searchProductDto)


### Example

```typescript
import {
    ProductsApi,
    Configuration,
    SearchProductDto
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new ProductsApi(configuration);

let searchProductDto: SearchProductDto; //

const { status, data } = await apiInstance.productsControllerAdvancedSearch(
    searchProductDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **searchProductDto** | **SearchProductDto**|  | |


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Search results with relevance scores |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **productsControllerCompareProducts**
> productsControllerCompareProducts()


### Example

```typescript
import {
    ProductsApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new ProductsApi(configuration);

const { status, data } = await apiInstance.productsControllerCompareProducts();
```

### Parameters
This endpoint does not have any parameters.


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Product comparison retrieved successfully |  -  |
|**400** | Bad request - Must compare 2-4 products |  -  |
|**404** | Some products not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **productsControllerCreate**
> productsControllerCreate(createProductDto)


### Example

```typescript
import {
    ProductsApi,
    Configuration,
    CreateProductDto
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new ProductsApi(configuration);

let createProductDto: CreateProductDto; //

const { status, data } = await apiInstance.productsControllerCreate(
    createProductDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **createProductDto** | **CreateProductDto**|  | |


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**201** | Product created successfully |  -  |
|**400** | Bad request - Validation failed or category not found |  -  |
|**401** | Unauthorized - Invalid or missing token |  -  |
|**403** | Forbidden - Admin role required |  -  |
|**409** | Conflict - SKU already exists |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **productsControllerFindAll**
> productsControllerFindAll()


### Example

```typescript
import {
    ProductsApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new ProductsApi(configuration);

let search: string; //Search by product name, brand, or model (optional) (default to undefined)
let categoryId: number; //Filter by category ID (optional) (default to undefined)
let brand: string; //Filter by brand (optional) (default to undefined)
let minPrice: number; //Minimum price filter (optional) (default to undefined)
let maxPrice: number; //Maximum price filter (optional) (default to undefined)
let isFeatured: boolean; //Filter featured products only (optional) (default to undefined)
let isActive: boolean; //Filter active products only (default: true) (optional) (default to true)
let sortBy: 'created_at' | 'price' | 'name' | 'stock_quantity'; //Sort by field (optional) (default to undefined)
let sortOrder: 'asc' | 'desc'; //Sort order (optional) (default to undefined)
let page: number; //Page number (optional) (default to 1)
let limit: number; //Items per page (optional) (default to 20)

const { status, data } = await apiInstance.productsControllerFindAll(
    search,
    categoryId,
    brand,
    minPrice,
    maxPrice,
    isFeatured,
    isActive,
    sortBy,
    sortOrder,
    page,
    limit
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **search** | [**string**] | Search by product name, brand, or model | (optional) defaults to undefined|
| **categoryId** | [**number**] | Filter by category ID | (optional) defaults to undefined|
| **brand** | [**string**] | Filter by brand | (optional) defaults to undefined|
| **minPrice** | [**number**] | Minimum price filter | (optional) defaults to undefined|
| **maxPrice** | [**number**] | Maximum price filter | (optional) defaults to undefined|
| **isFeatured** | [**boolean**] | Filter featured products only | (optional) defaults to undefined|
| **isActive** | [**boolean**] | Filter active products only (default: true) | (optional) defaults to true|
| **sortBy** | [**&#39;created_at&#39; | &#39;price&#39; | &#39;name&#39; | &#39;stock_quantity&#39;**]**Array<&#39;created_at&#39; &#124; &#39;price&#39; &#124; &#39;name&#39; &#124; &#39;stock_quantity&#39;>** | Sort by field | (optional) defaults to undefined|
| **sortOrder** | [**&#39;asc&#39; | &#39;desc&#39;**]**Array<&#39;asc&#39; &#124; &#39;desc&#39;>** | Sort order | (optional) defaults to undefined|
| **page** | [**number**] | Page number | (optional) defaults to 1|
| **limit** | [**number**] | Items per page | (optional) defaults to 20|


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Products retrieved successfully |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **productsControllerFindBySlug**
> productsControllerFindBySlug()


### Example

```typescript
import {
    ProductsApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new ProductsApi(configuration);

let slug: string; // (default to undefined)

const { status, data } = await apiInstance.productsControllerFindBySlug(
    slug
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **slug** | [**string**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Product retrieved successfully |  -  |
|**404** | Product not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **productsControllerFindOne**
> productsControllerFindOne()


### Example

```typescript
import {
    ProductsApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new ProductsApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.productsControllerFindOne(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Product retrieved successfully |  -  |
|**404** | Product not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **productsControllerGetFeatured**
> productsControllerGetFeatured()


### Example

```typescript
import {
    ProductsApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new ProductsApi(configuration);

let limit: number; // (optional) (default to undefined)

const { status, data } = await apiInstance.productsControllerGetFeatured(
    limit
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **limit** | [**number**] |  | (optional) defaults to undefined|


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Featured products retrieved successfully |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **productsControllerGetFilterOptions**
> productsControllerGetFilterOptions()


### Example

```typescript
import {
    ProductsApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new ProductsApi(configuration);

const { status, data } = await apiInstance.productsControllerGetFilterOptions();
```

### Parameters
This endpoint does not have any parameters.


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Filter options retrieved successfully |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **productsControllerGetRelatedProducts**
> productsControllerGetRelatedProducts()


### Example

```typescript
import {
    ProductsApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new ProductsApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.productsControllerGetRelatedProducts(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Related products retrieved successfully |  -  |
|**404** | Product not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **productsControllerGetSuggestions**
> productsControllerGetSuggestions()


### Example

```typescript
import {
    ProductsApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new ProductsApi(configuration);

let query: string; // (default to undefined)

const { status, data } = await apiInstance.productsControllerGetSuggestions(
    query
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **query** | [**string**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Suggestions retrieved successfully |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **productsControllerRemove**
> productsControllerRemove()


### Example

```typescript
import {
    ProductsApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new ProductsApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.productsControllerRemove(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Product deleted successfully |  -  |
|**401** | Unauthorized - Invalid or missing token |  -  |
|**403** | Forbidden - Admin role required |  -  |
|**404** | Product not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **productsControllerToggleActive**
> productsControllerToggleActive()


### Example

```typescript
import {
    ProductsApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new ProductsApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.productsControllerToggleActive(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Active status updated successfully |  -  |
|**401** | Unauthorized - Invalid or missing token |  -  |
|**403** | Forbidden - Admin role required |  -  |
|**404** | Product not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **productsControllerToggleFeatured**
> productsControllerToggleFeatured()


### Example

```typescript
import {
    ProductsApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new ProductsApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.productsControllerToggleFeatured(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Featured status updated successfully |  -  |
|**401** | Unauthorized - Invalid or missing token |  -  |
|**403** | Forbidden - Admin role required |  -  |
|**404** | Product not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **productsControllerUpdate**
> productsControllerUpdate(updateProductDto)


### Example

```typescript
import {
    ProductsApi,
    Configuration,
    UpdateProductDto
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new ProductsApi(configuration);

let id: number; // (default to undefined)
let updateProductDto: UpdateProductDto; //

const { status, data } = await apiInstance.productsControllerUpdate(
    id,
    updateProductDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateProductDto** | **UpdateProductDto**|  | |
| **id** | [**number**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Product updated successfully |  -  |
|**400** | Bad request - Validation failed |  -  |
|**401** | Unauthorized - Invalid or missing token |  -  |
|**403** | Forbidden - Admin role required |  -  |
|**404** | Product not found |  -  |
|**409** | Conflict - SKU already exists |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **productsControllerUpdateStock**
> productsControllerUpdateStock()


### Example

```typescript
import {
    ProductsApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new ProductsApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.productsControllerUpdateStock(
    id
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **id** | [**number**] |  | defaults to undefined|


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Stock updated successfully |  -  |
|**400** | Bad request - Invalid stock quantity |  -  |
|**401** | Unauthorized - Invalid or missing token |  -  |
|**403** | Forbidden - Admin role required |  -  |
|**404** | Product not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

