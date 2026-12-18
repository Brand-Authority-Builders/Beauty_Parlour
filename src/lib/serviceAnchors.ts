/** Keeps public service fragment URLs and home-page element IDs in sync. */
export const SERVICE_ANCHOR_NAVIGATION_EVENT = "service-anchor-navigation";

export function createServiceAnchorSegment(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getServiceAnchorId(serviceId: string): string {
  return `service-${serviceId}`;
}

export function getSubserviceAnchorId(
  serviceId: string,
  subserviceName: string
): string {
  return `${getServiceAnchorId(serviceId)}-${createServiceAnchorSegment(subserviceName)}`;
}

export function getServiceHref(serviceId: string): string {
  return `/#${getServiceAnchorId(serviceId)}`;
}

export function getSubserviceHref(
  serviceId: string,
  subserviceName: string
): string {
  return `/#${getSubserviceAnchorId(serviceId, subserviceName)}`;
}
