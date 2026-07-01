package com.hms.MediaMS.service.Impl;

import java.io.IOException;
import java.util.Optional;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.hms.MediaMS.dto.MediaFileDTO;
import com.hms.MediaMS.entity.MediaFile;
import com.hms.MediaMS.entity.Storage;
import com.hms.MediaMS.exception.HmsException;
import com.hms.MediaMS.repository.MediaFIleRepository;
import com.hms.MediaMS.service.MediaService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class MediaServiceImpl implements MediaService {

  private final MediaFIleRepository mediaFileRepository;

  @Override
  public MediaFileDTO storeFile(MultipartFile file) throws IOException {
    MediaFile mediaFile = MediaFile.builder()
        .name(file.getOriginalFilename())
        .type(file.getContentType())
        .size(file.getSize())
        .data(file.getBytes())
        .storage(Storage.DB)
        .build();

    MediaFile savedFile = mediaFileRepository.save(mediaFile);
    return MediaFileDTO.builder()
        .id(savedFile.getId())
        .name(savedFile.getName())
        .type(savedFile.getType())
        .size(savedFile.getSize())
        .build();
  }

  @Override
  public Optional<MediaFile> getFile(Long id) throws HmsException {
    return mediaFileRepository.findById(id);
  }

}
