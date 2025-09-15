'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAppStore } from '@/store/useAppStore';
import { Priority } from '@/types';
import { getRandomRealityCheck } from '@/lib/project-utils';

interface ProjectCreateDialogProps {
  children?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function ProjectCreateDialog({ children, open: controlledOpen, onOpenChange }: ProjectCreateDialogProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const setOpen = onOpenChange || setInternalOpen;
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [realityCheck, setRealityCheck] = useState('');
  
  const { createProject, projects, error, setError } = useAppStore();
  
  const activeProjects = projects.filter(p => p.status === 'active');
  const canCreateProject = activeProjects.length < 3;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) {
      setError('Project title is required');
      return;
    }
    
    if (!description.trim()) {
      setError('Project description is required');
      return;
    }

    createProject(title.trim(), description.trim(), priority);
    
    // Reset form
    setTitle('');
    setDescription('');
    setPriority('medium');
    setRealityCheck('');
    setOpen(false);
  };

  const handleOpenChange = (newOpen: boolean) => {
    setOpen(newOpen);
    if (newOpen) {
      setRealityCheck(getRandomRealityCheck());
      setError(undefined);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {children && (
        <DialogTrigger asChild>
          {children}
        </DialogTrigger>
      )}
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-base font-mono">
            {canCreateProject ? 'Create New Project' : 'Project Limit Reached'}
          </DialogTitle>
        </DialogHeader>
        
        {canCreateProject ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Reality Check */}
            <div className="p-3 bg-muted rounded-md">
              <p className="text-sm text-muted-foreground mb-2">Reality Check:</p>
              <p className="text-sm font-medium">{realityCheck}</p>
            </div>

            {/* Project Title */}
            <div className="space-y-2">
              <Label htmlFor="title" className="text-sm">Project Title</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter project title..."
                className="font-mono"
                maxLength={100}
              />
            </div>

            {/* Project Description */}
            <div className="space-y-2">
              <Label htmlFor="description" className="text-sm">Description</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What problem does this solve? What's the core functionality?"
                className="font-mono resize-none"
                rows={3}
                maxLength={500}
              />
            </div>

            {/* Priority */}
            <div className="space-y-2">
              <Label htmlFor="priority" className="text-sm">Priority</Label>
              <Select value={priority} onValueChange={(value: Priority) => setPriority(value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="high">High Priority</SelectItem>
                  <SelectItem value="medium">Medium Priority</SelectItem>
                  <SelectItem value="low">Low Priority</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-3 bg-accent-red/10 border border-accent-red/20 rounded-md">
                <p className="text-sm text-accent-red">{error}</p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex justify-end space-x-2 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
                className="text-sm"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="text-sm"
                disabled={!title.trim() || !description.trim()}
              >
                Create Project
              </Button>
            </div>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="p-4 bg-accent-yellow/10 border border-accent-yellow/20 rounded-md">
              <p className="text-sm text-accent-yellow font-medium">
                Maximum 3 active projects allowed
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Archive a project to create a new one
              </p>
            </div>
            
            <div className="space-y-2">
              <p className="text-sm font-medium">Active Projects:</p>
              <div className="space-y-1">
                {activeProjects.map(project => (
                  <div key={project.id} className="text-sm text-muted-foreground">
                    • {project.title}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <Button
                variant="outline"
                onClick={() => setOpen(false)}
                className="text-sm"
              >
                Close
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
