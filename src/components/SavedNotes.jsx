import React from 'react';
import { FileText, Calendar, MoreVertical, Trash2, CreditCard as Edit3 } from 'lucide-react';




const SavedNotes= ({ notes, onDeleteNote }) => {
  const [activeDropdown, setActiveDropdown] = React.useState(null);

  const formatDate = (date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    }).format(date);
  };

  const getSubjectColor = (subject) => {
    const colors = {
      'History': 'bg-amber-100 text-amber-800',
      'Science': 'bg-green-100 text-green-800',
      'Math': 'bg-blue-100 text-blue-800',
      'General': 'bg-gray-100 text-gray-800',
    };
    return colors[subject] || colors.General;
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Saved Notes</h1>
        <p className="text-gray-600">Your collection of important study materials</p>
      </div>

      {notes.length === 0 ? (
        <div className="text-center py-12">
          <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No notes saved yet</h3>
          <p className="text-gray-500">Start chatting with the AI assistant and save important responses as notes.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {notes.map((note) => (
            <div
              key={note.id}
              className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-blue-50 rounded-lg">
                    <FileText className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 line-clamp-1">
                      {note.title}
                    </h3>
                    <div className="flex items-center space-x-3 mt-1">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getSubjectColor(note.subject)}`}>
                        {note.subject}
                      </span>
                      <div className="flex items-center text-sm text-gray-500">
                        <Calendar className="h-4 w-4 mr-1" />
                        {formatDate(note.createdAt)}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative">
                  <button
                    onClick={() => setActiveDropdown(activeDropdown === note.id ? null : note.id)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <MoreVertical className="h-4 w-4 text-gray-500" />
                  </button>

                  {activeDropdown === note.id && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10">
                      <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 flex items-center rounded-t-lg">
                        <Edit3 className="h-4 w-4 mr-2" />
                        Edit note
                      </button>
                      <button
                        onClick={() => {
                          onDeleteNote(note.id);
                          setActiveDropdown(null);
                        }}
                        className="w-full text-left px-4 py-2 text-sm text-red-700 hover:bg-red-50 flex items-center rounded-b-lg"
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete note
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <p className="text-gray-700 leading-relaxed">
                {note.content}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SavedNotes;