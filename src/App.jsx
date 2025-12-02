import React, { useState } from 'react';
import './App.css';
import {
  StatusBar,
  HomeIndicator,
  Topbar,
  ChatInput,
  VoiceButton,
  UserBubble,
  BotBubble,
  LikeButtons,
  ThinkingProcessCard,
  Options,
  OptionCard,
  RecommendedBadge,
  QuickAccessCard,
  QuickAccessGrid,
  Timeline,
  TimelineCard,
  ReviewSubmit,
  Rating,
  ChatBody,
  VoiceSheet,
  Drawer,
  BottomSheet,
  PinIcon
} from './components';

function App() {
  const [rtl, setRtl] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [bottomSheetOpen, setBottomSheetOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [rating, setRating] = useState(3);
  const [activeSection, setActiveSection] = useState('all');

  // Sample data
  const options = [
    { id: '1', title: 'الدردشة مع بوت ADL', description: 'الدردشة مع بوت ADL', recommended: true },
    { id: '2', title: 'الدردشة مع بوت ADL', description: 'الدردشة مع بوت ADL', recommended: false },
    { id: '3', title: 'الدردشة مع بوت ADL', description: 'الدردشة مع بوت ADL', recommended: false },
  ];

  const quickAccessCards = [
    { id: '1', title: 'Chat With ADL Bot' },
    { id: '2', title: 'Submit a Complaint' },
  ];

  const timelineItems = [
    { date: 'Today', title: 'Timeline Title', tense: 'current', state: 'in_progress' },
    { date: 'Jul 00', title: 'Timeline Title', tense: 'future', state: 'open' },
    { date: 'Jul 00', title: 'Timeline Title', tense: 'future', state: 'open' },
  ];

  const thinkingSteps = [
    { title: 'Show Thinking', description: 'Lorem ipsum dolor sit amet consectetur. Lorem sit nullam tristique diam.' },
    { title: 'Loreum Ipslum', description: 'Lorem ipsum dolor sit amet consectetur. Lorem sit nullam tristique diam.' },
    { title: 'Loreum Ipslum', description: 'Lorem ipsum dolor sit amet consectetur. Lorem sit nullam tristique diam.' },
  ];

  const drawerSections = [
    {
      title: 'Section Header',
      items: [
        { label: 'Label', selected: true },
        { label: 'Label', selected: false },
        { label: 'Label', selected: false },
        { label: 'Label', selected: false },
      ]
    },
    {
      title: 'Section Header',
      items: [
        { label: 'Label', selected: false },
        { label: 'Label', selected: false },
        { label: 'Label', selected: false },
        { label: 'Label', selected: false },
      ]
    }
  ];

  const bottomSheetItems = [
    { label: 'Item', onClick: () => console.log('Item 1') },
    { label: 'Item', onClick: () => console.log('Item 2') },
    { label: 'Item', onClick: () => console.log('Item 3') },
    { label: 'Item', onClick: () => console.log('Item 4') },
    { label: 'Item', onClick: () => console.log('Item 5') },
  ];

  const sampleMessages = [
    { type: 'user', content: 'Hello, I need help with my complaint.' },
    { 
      type: 'bot', 
      content: 'Hello! I\'d be happy to help you with your complaint. Please select the type of issue you\'re experiencing:',
      showThinking: true,
      options: options,
      selectedOption: selectedOption
    },
  ];

  const sections = [
    { id: 'all', label: 'All Components' },
    { id: 'status', label: 'Status Bar' },
    { id: 'topbar', label: 'Topbar' },
    { id: 'chat', label: 'Chat Components' },
    { id: 'options', label: 'Options' },
    { id: 'timeline', label: 'Timeline' },
    { id: 'cards', label: 'Cards' },
    { id: 'sheets', label: 'Sheets & Drawers' },
    { id: 'misc', label: 'Misc Components' },
  ];

  return (
    <div className={`app ${rtl ? 'rtl' : ''}`} dir={rtl ? 'rtl' : 'ltr'}>
      <header className="app-header">
        <h1>AZMx Component Library</h1>
        <p>17 Figma Components implemented in React</p>
        <div className="app-controls">
          <button 
            className={`control-btn ${!rtl ? 'active' : ''}`}
            onClick={() => setRtl(false)}
          >
            LTR
          </button>
          <button 
            className={`control-btn ${rtl ? 'active' : ''}`}
            onClick={() => setRtl(true)}
          >
            RTL
          </button>
        </div>
      </header>

      <nav className="app-nav">
        {sections.map((section) => (
          <button
            key={section.id}
            className={`nav-btn ${activeSection === section.id ? 'active' : ''}`}
            onClick={() => setActiveSection(section.id)}
          >
            {section.label}
          </button>
        ))}
      </nav>

      <main className="app-content">
        {/* Status Bar Section */}
        {(activeSection === 'all' || activeSection === 'status') && (
          <section className="component-section">
            <h2>1. Status Bar</h2>
            <div className="component-demo phone-frame">
              <StatusBar rtl={rtl} />
            </div>
          </section>
        )}

        {/* Home Indicator Section */}
        {(activeSection === 'all' || activeSection === 'status') && (
          <section className="component-section">
            <h2>2. Home Indicator</h2>
            <div className="component-demo phone-frame">
              <HomeIndicator />
            </div>
          </section>
        )}

        {/* Topbar Section */}
        {(activeSection === 'all' || activeSection === 'topbar') && (
          <section className="component-section">
            <h2>3. Topbar</h2>
            <div className="component-demo phone-frame">
              <Topbar 
                rtl={rtl} 
                onMenuClick={() => setDrawerOpen(true)}
                onBackClick={() => console.log('Back clicked')}
              />
            </div>
          </section>
        )}

        {/* Chat Input Section */}
        {(activeSection === 'all' || activeSection === 'chat') && (
          <section className="component-section">
            <h2>4. Chat Input</h2>
            <div className="">
              <ChatInput 
                rtl={rtl}
                onSend={(msg) => console.log('Send:', msg)}
                onAttach={() => console.log('Attach')}
                onVoice={() => console.log('Voice')}
              />
            </div>
            <h3>Voice Button States</h3>
            <div className="component-demo horizontal">
              <VoiceButton active={false} label="Record" />
              <VoiceButton active={true} label="Stop" />
            </div>
          </section>
        )}

        {/* Chat Bubbles Section */}
        {(activeSection === 'all' || activeSection === 'chat') && (
          <section className="component-section">
            <h2>5. Chat Bubbles</h2>
            <div className="component-demo">
              <UserBubble message="Hello, I need help with my account." rtl={rtl} />
            </div>
            <div className="component-demo">
              <BotBubble 
                message="Hello! I'm here to help you. What would you like to know about your account?"
                rtl={rtl}
                showThinking={true}
                thinkingSteps={thinkingSteps}
                onCopy={() => console.log('Copy')}
                onRegenerate={() => console.log('Regenerate')}
                onLike={() => console.log('Like')}
                onDislike={() => console.log('Dislike')}
              />
            </div>
          </section>
        )}

        {/* Like Buttons Section */}
        {(activeSection === 'all' || activeSection === 'chat') && (
          <section className="component-section">
            <h2>6. Like Buttons</h2>
            <div className="component-demo horizontal">
              <LikeButtons likeState={null} />
              <LikeButtons likeState="like" />
              <LikeButtons likeState="dislike" />
            </div>
          </section>
        )}

        {/* Thinking Process Section */}
        {(activeSection === 'all' || activeSection === 'chat') && (
          <section className="component-section">
            <h2>7. Thinking Process</h2>
            <div className="component-demo">
              <ThinkingProcessCard rtl={rtl} steps={thinkingSteps} />
            </div>
          </section>
        )}

        {/* Options Section */}
        {(activeSection === 'all' || activeSection === 'options') && (
          <section className="component-section">
            <h2>8. Options Card</h2>
            <div className="component-demo horizontal">
              <OptionCard
                title="الدردشة مع بوت ADL"
                description="الدردشة مع بوت ADL"
                selected={false}
                recommended={false}
                rtl={rtl}
              />
              <OptionCard
                title="الدردشة مع بوت ADL"
                description="الدردشة مع بوت ADL"
                selected={true}
                recommended={true}
                rtl={rtl}
              />
            </div>
            <h3>Options List</h3>
            <div className="component-demo">
              <Options
                options={options}
                selectedId={selectedOption}
                rtl={rtl}
                onSelect={setSelectedOption}
              />
            </div>
          </section>
        )}

        {/* Recommended Badge Section */}
        {(activeSection === 'all' || activeSection === 'options') && (
          <section className="component-section">
            <h2>9. Recommended Badge</h2>
            <div className="component-demo">
              <RecommendedBadge text="Recommended" />
            </div>
          </section>
        )}

        {/* Quick Access Cards Section */}
        {(activeSection === 'all' || activeSection === 'cards') && (
          <section className="component-section">
            <h2>10. Quick Access Cards</h2>
            <div className="component-demo horizontal">
              <QuickAccessCard
                title="Chat With ADL Bot"
                rtl={rtl}
                onClick={() => console.log('Card clicked')}
              />
            </div>
            <h3>Quick Access Grid</h3>
            <div className="component-demo">
              <QuickAccessGrid
                cards={quickAccessCards}
                rtl={rtl}
                onCardClick={(id) => console.log('Card clicked:', id)}
              />
            </div>
          </section>
        )}

        {/* Timeline Section */}
        {(activeSection === 'all' || activeSection === 'timeline') && (
          <section className="component-section">
            <h2>11. Timeline</h2>
            <div className="component-demo">
              <Timeline items={timelineItems} rtl={rtl} />
            </div>
            <h3>Timeline Card</h3>
            <div className="component-demo">
              <TimelineCard
                title="إسم الطلب"
                subtitle="شكوى مالية"
                items={timelineItems}
                rtl={rtl}
              />
            </div>
          </section>
        )}

        {/* Review & Submit Section */}
        {(activeSection === 'all' || activeSection === 'cards') && (
          <section className="component-section">
            <h2>12. Review & Submit</h2>
            <div className="component-demo">
              <ReviewSubmit
                title="إسم الطلب"
                subtitle="شكوى مالية"
                buttonText="View"
                rtl={rtl}
                onView={() => console.log('View clicked')}
              />
            </div>
          </section>
        )}

        {/* Rating Section */}
        {(activeSection === 'all' || activeSection === 'misc') && (
          <section className="component-section">
            <h2>13. Rating</h2>
            <div className="component-demo horizontal">
              <Rating value={rating} onChange={setRating} />
              <span className="rating-value">{rating} / 5</span>
            </div>
          </section>
        )}

        {/* Chat Body Section */}
        {(activeSection === 'all' || activeSection === 'chat') && (
          <section className="component-section">
            <h2>14. Chat Body</h2>
            <div className="component-demo phone-frame tall">
              <ChatBody
                messages={sampleMessages}
                isEmpty={false}
                rtl={rtl}
                onOptionSelect={(msgId, optionId) => setSelectedOption(optionId)}
              />
            </div>
            <h3>Empty State</h3>
            <div className="component-demo phone-frame">
              <ChatBody isEmpty={true} rtl={rtl} />
            </div>
          </section>
        )}

        {/* Voice Sheet Section */}
        {(activeSection === 'all' || activeSection === 'sheets') && (
          <section className="component-section">
            <h2>15. Voice Sheet</h2>
            <div className="component-demo phone-frame tall">
              <VoiceSheet
                isRecording={true}
                duration={45}
                rtl={rtl}
                onStop={() => console.log('Stop recording')}
              />
            </div>
          </section>
        )}

        {/* Drawer Section */}
        {(activeSection === 'all' || activeSection === 'sheets') && (
          <section className="component-section">
            <h2>16. Drawer</h2>
            <div className="component-demo">
              <button 
                className="demo-btn"
                onClick={() => setDrawerOpen(true)}
              >
                Open Drawer
              </button>
            </div>
          </section>
        )}

        {/* Bottom Sheet Section */}
        {(activeSection === 'all' || activeSection === 'sheets') && (
          <section className="component-section">
            <h2>17. Bottom Sheet</h2>
            <div className="component-demo">
              <button 
                className="demo-btn"
                onClick={() => setBottomSheetOpen(true)}
              >
                Open Bottom Sheet
              </button>
            </div>
          </section>
        )}
      </main>

      {/* Drawer */}
      <Drawer
        isOpen={drawerOpen}
        sections={drawerSections}
        rtl={rtl}
        onClose={() => setDrawerOpen(false)}
        onNewChat={() => console.log('New chat')}
      />

      {/* Bottom Sheet */}
      <BottomSheet
        isOpen={bottomSheetOpen}
        title="Section Header"
        items={bottomSheetItems}
        onClose={() => setBottomSheetOpen(false)}
      />

      <footer className="app-footer">
        <HomeIndicator />
      </footer>
    </div>
  );
}

export default App;

