export type MessageDirection = 'received' | 'sent';
export type WizardStep = 1 | 2 | 3;
export interface Participant { id: string; name: string; role: string; avatarBackground: string; avatarForeground: string }
export type ProjectIconId = 'business' | 'operations' | 'development' | 'data' | 'infrastructure' | 'cloud' | 'processes' | 'analytics' | 'commerce' | 'logistics' | 'training' | 'hr' | 'finance' | 'compliance' | 'launch' | 'project-management' | 'transformation' | 'strategy' | 'supply-chain' | 'requirements';
export interface ProjectConfiguration { name: string; date: string; startTime: string; viewerParticipantId: string; iconId: ProjectIconId }
export interface ConversationMessage { id: string; participantId: string; direction: MessageDirection; text: string }
export interface TypingIndicatorConfiguration { enabled: boolean; participantId: string | null }
export interface StudioDraft { schemaVersion: number; project: ProjectConfiguration; participants: Participant[]; messages: ConversationMessage[]; typingIndicator: TypingIndicatorConfiguration }
export interface StudioState { draft: StudioDraft; currentStep: WizardStep }
export interface MessageDropIntent { messageId: string; targetIndex: number; targetDirection: MessageDirection }
