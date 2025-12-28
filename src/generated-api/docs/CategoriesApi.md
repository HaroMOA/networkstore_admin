# CategoriesApi

All URIs are relative to *http://localhost*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**categoriesControllerCreate**](#categoriescontrollercreate) | **POST** /api/v1/categories | Create a new category (Admin only)|
|[**categoriesControllerFindAll**](#categoriescontrollerfindall) | **GET** /api/v1/categories | Get all categories with filters and pagination|
|[**categoriesControllerFindBySlug**](#categoriescontrollerfindbyslug) | **GET** /api/v1/categories/slug/{slug} | Get a category by slug (SEO-friendly)|
|[**categoriesControllerFindOne**](#categoriescontrollerfindone) | **GET** /api/v1/categories/{id} | Get a category by ID|
|[**categoriesControllerGetCategoryTree**](#categoriescontrollergetcategorytree) | **GET** /api/v1/categories/tree | Get category tree structure (hierarchical)|
|[**categoriesControllerGetRootCategories**](#categoriescontrollergetrootcategories) | **GET** /api/v1/categories/roots | Get root categories (no parent)|
|[**categoriesControllerRemove**](#categoriescontrollerremove) | **DELETE** /api/v1/categories/{id} | Delete a category - soft delete (Admin only)|
|[**categoriesControllerReorder**](#categoriescontrollerreorder) | **POST** /api/v1/categories/reorder | Reorder categories (Admin only)|
|[**categoriesControllerUpdate**](#categoriescontrollerupdate) | **PATCH** /api/v1/categories/{id} | Update a category (Admin only)|

# **categoriesControllerCreate**
> categoriesControllerCreate(createCategoryDto)


### Example

```typescript
import {
    CategoriesApi,
    Configuration,
    CreateCategoryDto
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new CategoriesApi(configuration);

let createCategoryDto: CreateCategoryDto; //

const { status, data } = await apiInstance.categoriesControllerCreate(
    createCategoryDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **createCategoryDto** | **CreateCategoryDto**|  | |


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
|**201** | Category created successfully |  -  |
|**400** | Bad request - Validation failed or parent not found |  -  |
|**401** | Unauthorized - Invalid or missing token |  -  |
|**403** | Forbidden - Admin role required |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **categoriesControllerFindAll**
> categoriesControllerFindAll()


### Example

```typescript
import {
    CategoriesApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new CategoriesApi(configuration);

let search: string; //Search by category name (optional) (default to undefined)
let parentId: number; //Filter by parent category ID (null for root categories) (optional) (default to undefined)
let isActive: boolean; //Filter by active status (optional) (default to undefined)
let includeProductsCount: boolean; //Include product count for each category (optional) (default to false)
let sortBy: 'display_order' | 'name' | 'created_at'; //Sort by field (optional) (default to undefined)
let sortOrder: 'asc' | 'desc'; //Sort order (optional) (default to undefined)
let page: number; //Page number (optional) (default to 1)
let limit: number; //Items per page (optional) (default to 50)

const { status, data } = await apiInstance.categoriesControllerFindAll(
    search,
    parentId,
    isActive,
    includeProductsCount,
    sortBy,
    sortOrder,
    page,
    limit
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **search** | [**string**] | Search by category name | (optional) defaults to undefined|
| **parentId** | [**number**] | Filter by parent category ID (null for root categories) | (optional) defaults to undefined|
| **isActive** | [**boolean**] | Filter by active status | (optional) defaults to undefined|
| **includeProductsCount** | [**boolean**] | Include product count for each category | (optional) defaults to false|
| **sortBy** | [**&#39;display_order&#39; | &#39;name&#39; | &#39;created_at&#39;**]**Array<&#39;display_order&#39; &#124; &#39;name&#39; &#124; &#39;created_at&#39;>** | Sort by field | (optional) defaults to undefined|
| **sortOrder** | [**&#39;asc&#39; | &#39;desc&#39;**]**Array<&#39;asc&#39; &#124; &#39;desc&#39;>** | Sort order | (optional) defaults to undefined|
| **page** | [**number**] | Page number | (optional) defaults to 1|
| **limit** | [**number**] | Items per page | (optional) defaults to 50|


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
|**200** | Categories retrieved successfully |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **categoriesControllerFindBySlug**
> categoriesControllerFindBySlug()


### Example

```typescript
import {
    CategoriesApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new CategoriesApi(configuration);

let slug: string; // (default to undefined)

const { status, data } = await apiInstance.categoriesControllerFindBySlug(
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
|**200** | Category retrieved successfully |  -  |
|**404** | Category not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **categoriesControllerFindOne**
> categoriesControllerFindOne()


### Example

```typescript
import {
    CategoriesApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new CategoriesApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.categoriesControllerFindOne(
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
|**200** | Category retrieved successfully |  -  |
|**404** | Category not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **categoriesControllerGetCategoryTree**
> categoriesControllerGetCategoryTree()


### Example

```typescript
import {
    CategoriesApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new CategoriesApi(configuration);

let includeInactive: boolean; //Include inactive categories (admin only) (optional) (default to undefined)

const { status, data } = await apiInstance.categoriesControllerGetCategoryTree(
    includeInactive
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **includeInactive** | [**boolean**] | Include inactive categories (admin only) | (optional) defaults to undefined|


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
|**200** | Category tree retrieved successfully |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **categoriesControllerGetRootCategories**
> categoriesControllerGetRootCategories()


### Example

```typescript
import {
    CategoriesApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new CategoriesApi(configuration);

const { status, data } = await apiInstance.categoriesControllerGetRootCategories();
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
|**200** | Root categories retrieved successfully |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **categoriesControllerRemove**
> categoriesControllerRemove()


### Example

```typescript
import {
    CategoriesApi,
    Configuration
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new CategoriesApi(configuration);

let id: number; // (default to undefined)

const { status, data } = await apiInstance.categoriesControllerRemove(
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
|**200** | Category deleted successfully |  -  |
|**400** | Cannot delete - has subcategories or products |  -  |
|**401** | Unauthorized - Invalid or missing token |  -  |
|**403** | Forbidden - Admin role required |  -  |
|**404** | Category not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **categoriesControllerReorder**
> categoriesControllerReorder(categoriesControllerReorderRequest)


### Example

```typescript
import {
    CategoriesApi,
    Configuration,
    CategoriesControllerReorderRequest
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new CategoriesApi(configuration);

let categoriesControllerReorderRequest: CategoriesControllerReorderRequest; //

const { status, data } = await apiInstance.categoriesControllerReorder(
    categoriesControllerReorderRequest
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **categoriesControllerReorderRequest** | **CategoriesControllerReorderRequest**|  | |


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
|**200** | Categories reordered successfully |  -  |
|**400** | Bad request - Invalid category IDs |  -  |
|**401** | Unauthorized - Invalid or missing token |  -  |
|**403** | Forbidden - Admin role required |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **categoriesControllerUpdate**
> categoriesControllerUpdate(updateCategoryDto)


### Example

```typescript
import {
    CategoriesApi,
    Configuration,
    UpdateCategoryDto
} from '@networkstore/admin-api-client';

const configuration = new Configuration();
const apiInstance = new CategoriesApi(configuration);

let id: number; // (default to undefined)
let updateCategoryDto: UpdateCategoryDto; //

const { status, data } = await apiInstance.categoriesControllerUpdate(
    id,
    updateCategoryDto
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **updateCategoryDto** | **UpdateCategoryDto**|  | |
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
|**200** | Category updated successfully |  -  |
|**400** | Bad request - Validation failed or circular reference |  -  |
|**401** | Unauthorized - Invalid or missing token |  -  |
|**403** | Forbidden - Admin role required |  -  |
|**404** | Category not found |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

