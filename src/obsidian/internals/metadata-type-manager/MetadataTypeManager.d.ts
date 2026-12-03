import type {
  App,
  CachedMetadata,
  Debouncer,
  Events,
  TFile
} from 'obsidian';

import type { getMetadataTypeManagerConstructor } from '../../implementations/constructors/internals/getMetadataTypeManagerConstructor.d.ts';
import type { PropertyInfo } from '../PropertyInfo.d.ts';
import type { PropertyWidget } from '../PropertyWidget.d.ts';
import type { PropertyWidgetEntry } from '../PropertyWidgetEntry.d.ts';
import type { PropertyWidgetType } from '../PropertyWidgetType.d.ts';
import type { MetadataTypeManagerPropertiesRecord } from './MetadataTypeManagerPropertiesRecord.d.ts';
import type { MetadataTypeManagerRegisteredTypeWidgetsRecord } from './MetadataTypeManagerRegisteredTypeWidgetsRecord.d.ts';
import type { MetadataTypeManagerTypesRecord } from './MetadataTypeManagerTypesRecord.d.ts';
import type { TypeInfo } from './TypeInfo.d.ts';

/**
 * Manager for frontmatter property types, handling registration and assignment of property widgets.
 *
 * @public
 * @unofficial
 */
export interface MetadataTypeManager extends Events {
  /**
   * Whether the component is currently loaded (from the {@link obsidian#Component} lifecycle).
   */
  _loaded: boolean;

  /**
   * Reference to the {@link obsidian#App}.
   */
  app: App;

  /**
   * Associated widget types for each property.
   */
  assignedWidgets: MetadataTypeManagerTypesRecord;

  /**
   * Unix timestamp of the last save
   */
  lastSave: number;

  /**
   * Debounced handler for property type config file changes on disk.
   */
  onConfigFileChange: Debouncer<[], Promise<void>>;

  /** The types that plugins registered, by lowercase property and then by plugin id. The first plugin wins. */
  pluginTypes: Map<string, Map<string, PropertyWidgetEntry>>;

  /**
   * Registered properties of the vault.
   */
  properties: MetadataTypeManagerPropertiesRecord;

  /**
   * Registered type widgets.
   */
  registeredTypeWidgets: MetadataTypeManagerRegisteredTypeWidgetsRecord;

  /** Debounced {@link MetadataTypeManager.rebuildProperties}. */
  requestRebuildProperties: Debouncer<[], void>;

  /** The {@link MetadataTypeManager.setType} calls that have been warned about. */
  setTypeWarnings: Set<string>;

  /**
   * Constructor.
   *
   * To get the constructor instance, use {@link getMetadataTypeManagerConstructor} from `obsidian-typings/implementations`.
   *
   * @param app - The app.
   * @returns The new instance.
   * @deprecated - Added only for typing purposes.
   */
  constructor2__?(app: App): this;

  /**
   * Get all registered properties of the vault.
   *
   * @returns Record of property names to their info.
   */
  getAllProperties(): Record<string, PropertyInfo>;

  /**
   * Get assigned widget type for property.
   *
   * @param property - Property name.
   * @returns The assigned widget type, or `null`.
   */
  getAssignedWidget(property: string): null | PropertyWidgetType;

  /**
   * Get the type that a plugin registered.
   *
   * @param property - The lowercase property.
   * @returns The type, or `null`.
   */
  getPluginType(property: string): null | PropertyWidgetEntry;

  /**
   * Get info for property.
   *
   * @param property - Property name.
   * @returns Information about the property.
   */
  getPropertyInfo(property: string): PropertyInfo;

  /**
   * Counts the notes whose frontmatter carries each property.
   *
   * @returns Record of lowercased property names to the number of notes using them.
   */
  getPropertyOccurrences(): Record<string, number>;

  /**
   * Get expected widget type for property and the one inferred from the property value.
   *
   * @param property - Property name.
   * @param value - Property value.
   * @returns Type information for the property.
   */
  getTypeInfo(property: string, value: unknown): TypeInfo;

  /**
   * Get the type that the user chose.
   *
   * @param property - The property.
   * @returns The type, or `null`.
   */
  getUserAssignedWidget(property: string): null | PropertyWidgetType;

  /**
   * Get property widget.
   *
   * @param type - Widget type name.
   * @returns The property widget.
   */
  getWidget(type: string): PropertyWidget;

  /**
   * Check whether a note has a property.
   *
   * @param property - The property.
   * @returns Whether one has.
   */
  hasPropertyOccurrence(property: string): boolean;

  /**
   * Check whether the user cannot change the type, because Obsidian or a plugin sets it.
   *
   * @param property - The property.
   * @returns Whether the user cannot.
   */
  isTypeLocked(property: string): boolean;

  /**
   * Load metadata type configuration.
   */
  load(): Promise<void>;

  /**
   * Load property types from config.
   *
   * @returns A promise that resolves when the property types are loaded.
   */
  loadData(): Promise<void>;

  /**
   * Handles the metadata cache `changed` event: records the frontmatter properties of the changed note, inferring
   * the widget of each property that has no assigned type.
   *
   * @param file - The changed file.
   * @param data - The file contents.
   * @param cache - The file's new metadata.
   */
  onCacheChanged(file: TFile, data: string, cache: CachedMetadata): void;

  /**
   * Handles the metadata cache `finished` event once: unsubscribes and rebuilds the properties.
   */
  onCacheFinished(): void;

  /**
   * Handle raw file system change events for the property type config.
   *
   * @param e - The raw file system change event.
   */
  onRaw(e: unknown): void;

  /**
   * Handles a vault config change: rebuilds the properties on the next frame when `userIgnoreFilters` changed.
   *
   * @param configKey - The changed config key.
   */
  onVaultConfigChanged(configKey: string): void;

  /**
   * Rebuilds {@link MetadataTypeManager.properties} from the assigned widgets and the frontmatter of every cached note.
   */
  rebuildProperties(): void;

  /**
   * Register event listeners for property type config file changes.
   */
  registerListeners(): void;

  /**
   * Register the type of a property for a plugin.
   *
   * @param pluginId - The id of the plugin.
   * @param property - The property.
   * @param type - The type.
   */
  registerType(pluginId: string, property: string, type: PropertyWidgetType): void;

  /**
   * Save property types to config.
   *
   * @returns A promise that resolves when the property types are saved.
   */
  save(): Promise<void>;

  /**
   * Set widget type for property.
   *
   * @param property - Property name.
   * @param type - Widget type to assign.
   * @returns A promise that resolves when the widget type is set.
   * @deprecated - Saves to `types.json`, which is user data. Use {@link obsidian#Plugin.registerPropertyType} instead.
   */
  setType(property: string, type: PropertyWidgetType): Promise<void>;

  /**
   * Set the type that the user chose, and save it.
   *
   * @param property - The property.
   * @param type - The type.
   * @returns A promise that resolves when it is saved.
   */
  setUserType(property: string, type: PropertyWidgetType): Promise<void>;

  /**
   * Unregister the type of a property.
   *
   * @param pluginId - The id of the plugin.
   * @param property - The property.
   */
  unregisterType(pluginId: string, property: string): void;

  /**
   * Unset widget type for property.
   *
   * @param property - Property name.
   * @returns A promise that resolves when the widget type is unset.
   */
  unsetType(property: string): Promise<void>;
}
