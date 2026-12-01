'use client';

import React from 'react';

import EditorialServiceTemplate from '../editorial/EditorialServiceTemplate';
import { editorialConfigs } from '../editorial/serviceEditorialConfigs';

export default function AutomationIntegrationPage() {
  return <EditorialServiceTemplate config={editorialConfigs['ai-automation-agents']} />;
}
