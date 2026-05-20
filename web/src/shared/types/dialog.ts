export type CrudDialogState<T, EntityKey extends string = "item"> =
  | { type: "closed" }
  | { type: "create" }
  | ({ type: "edit" } & Record<EntityKey, T>)
  | ({ type: "delete" } & Record<EntityKey, T>);
