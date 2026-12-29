import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { SceneHost } from '@/components/three/SceneHost';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { SafeMarkdown } from '@/components/ui/SafeMarkdown';
import { contentService } from '@/lib/contentService';

describe('SceneHost fallback', () => {
  it('renders StaticFallback when motion is reduced', () => {
    render(<SceneHost theme="cyan" activeTab="about" motionEnabled={false} />);
    expect(screen.getByTestId('static-3d-fallback')).toBeInTheDocument();
  });
});

describe('ProjectsSection', () => {
  it('filters projects by category chip and notifies selection', () => {
    const onSelect = vi.fn();
    render(
      <ProjectsSection
        projects={contentService.getProjects()}
        theme="cyan"
        motionEnabled={false}
        openProjectSlug={null}
        onSelectProject={onSelect}
      />,
    );

    expect(screen.getByRole('heading', { name: 'VaultScan' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'PORT-SCANNER' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'STUDENT-PLANAR' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Cybersecurity/i }));
    expect(screen.getByRole('heading', { name: 'VaultScan' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'PORT-SCANNER' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'STUDENT-PLANAR' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Open case study for VaultScan/i }));
    expect(onSelect).toHaveBeenCalledWith('vaultscan');
  });
});

describe('SafeMarkdown', () => {
  it('does not render executable script tags or unsafe javascript links', () => {
    const { container } = render(
      <SafeMarkdown
        content={'Hello <script>alert(1)</script> [click](javascript:alert(1)) **bold**'}
      />,
    );
    expect(container.querySelector('script')).toBeNull();
    expect(container.querySelector('a')).toBeNull();
    expect(screen.getByText('bold').tagName).toBe('STRONG');
  });
});
