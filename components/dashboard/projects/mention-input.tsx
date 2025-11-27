"use client";

import { useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { User } from "./types";

interface MentionInputProps {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  users: User[];
  searchPlaceholder?: string;
  emptyMessage?: string;
  required?: boolean;
}

export function MentionInput({
  id,
  label,
  placeholder,
  value,
  onChange,
  users,
  searchPlaceholder = "Search users...",
  emptyMessage = "No users found.",
  required = false,
}: MentionInputProps) {
  const [mentionOpen, setMentionOpen] = useState(false);
  const [mentionQuery, setMentionQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (newValue: string) => {
    onChange(newValue);

    const cursorPosition = inputRef.current?.selectionStart || newValue.length;
    const textBeforeCursor = newValue.substring(0, cursorPosition);
    const lastAtIndex = textBeforeCursor.lastIndexOf("@");

    if (lastAtIndex !== -1) {
      const query = textBeforeCursor.substring(lastAtIndex + 1).trim();
      if (!query.includes(" ") && query.length >= 0) {
        setMentionQuery(query);
        setMentionOpen(true);
      } else {
        setMentionOpen(false);
      }
    } else {
      setMentionOpen(false);
    }
  };

  const handleSelect = (user: User) => {
    const currentValue = value;
    const cursorPosition =
      inputRef.current?.selectionStart || currentValue.length;
    const textBeforeCursor = currentValue.substring(0, cursorPosition);
    const lastAtIndex = textBeforeCursor.lastIndexOf("@");
    const textAfterCursor = currentValue.substring(cursorPosition);

    if (lastAtIndex !== -1) {
      const beforeMention = currentValue.substring(0, lastAtIndex);
      const newValue = `${beforeMention}@${user.name} ${textAfterCursor}`;
      onChange(newValue);
      setMentionOpen(false);
      setMentionQuery("");

      setTimeout(() => {
        if (inputRef.current) {
          const newPosition = lastAtIndex + user.name.length + 2;
          inputRef.current.setSelectionRange(newPosition, newPosition);
          inputRef.current.focus();
        }
      }, 0);
    }
  };

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(mentionQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(mentionQuery.toLowerCase())
  );

  return (
    <Popover open={mentionOpen}>
      <PopoverTrigger asChild>
        <div className="w-full">
          <Input
            ref={inputRef}
            id={id}
            placeholder={placeholder}
            value={value}
            onChange={(e) => handleChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                setMentionOpen(false);
              }
            }}
            onBlur={() => {
              setTimeout(() => setMentionOpen(false), 200);
            }}
            required={required}
          />
        </div>
      </PopoverTrigger>
      <PopoverContent
        className="w-[300px] p-0 bg-white border border-input shadow-lg flex flex-col"
        align="start"
        side="bottom"
        sideOffset={4}
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <Command
          shouldFilter={false}
          className="bg-white flex flex-col h-full max-h-[300px]"
        >
          <CommandInput
            placeholder={searchPlaceholder}
            value={mentionQuery}
            onValueChange={setMentionQuery}
          />
          <CommandList className="flex-1 overflow-y-auto max-h-[250px]">
            <CommandEmpty>{emptyMessage}</CommandEmpty>
            <CommandGroup>
              {filteredUsers.map((user) => (
                <CommandItem
                  key={user.id}
                  value={`${user.name} ${user.email}`}
                  onSelect={() => handleSelect(user)}
                  className="cursor-pointer aria-selected:bg-accent"
                >
                  <div className="flex flex-col gap-0.5 py-1.5 w-full">
                    <span className="font-medium text-sm leading-tight">
                      {user.name}
                    </span>
                    <span className="text-xs text-muted-foreground leading-tight">
                      {user.email}
                    </span>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

