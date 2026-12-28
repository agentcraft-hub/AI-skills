# API and service checks

Read the actual contract (OpenAPI, protobuf or project schema). Map cases to method, route or RPC, role, request, expected status, fields and persistent side effects. For RPC check domain status and metadata as appropriate. Do not assume HTTP 200 means business success.

Cover a valid request, malformed and missing fields, permission boundaries using test accounts, limits, pagination order and duplicate requests where relevant. Check stable IDs, error contracts and unexpected mutations. Use local fixtures and exclude credentials from logs. Skip write requests when the target or isolation is uncertain.
